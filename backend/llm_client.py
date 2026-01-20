"""
Groq API client for LLM inference
"""
import os
import re
from typing import Dict, List
from groq import Groq
from models import (
    DetectedIssue, RootCause, CorrectiveAction, 
    ReliabilityAssessment, SeverityLevel, AnalysisResponse
)


class GroqClient:
    """Client for interacting with Groq API"""
    
    def __init__(self, model: str = "llama-3.3-70b-versatile"):
        """
        Initialize Groq client
        
        Args:
            model: Model name (default: llama-3.3-70b-versatile)
                   Alternatives: llama-3.1-8b-instant, mixtral-8x7b-32768
        """
        api_key = os.getenv("GROQ_API_KEY")
        if not api_key:
            raise ValueError("GROQ_API_KEY environment variable not set")
        
        self.client = Groq(api_key=api_key)
        self.model = model
        
    def generate_analysis(self, system_prompt: str, user_prompt: str) -> AnalysisResponse:
        """
        Generate structured analysis using Groq
        
        Args:
            system_prompt: ASD system prompt
            user_prompt: Experiment details
            
        Returns:
            Structured AnalysisResponse
        """
        try:
            # Call Groq API
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                temperature=0.3,  # Lower temperature for focused analysis
                max_tokens=4096,
                top_p=0.9
            )
            
            raw_text = response.choices[0].message.content
            
            # Parse the structured response
            parsed = self._parse_response(raw_text)
            parsed['raw_analysis'] = raw_text
            
            return AnalysisResponse(**parsed)
            
        except Exception as e:
            raise RuntimeError(f"Groq API call failed: {str(e)}")
    
    def _parse_response(self, text: str) -> Dict:
        """
        Parse structured sections from LLM response
        
        Args:
            text: Raw LLM output
            
        Returns:
            Dictionary with parsed sections
        """
        # Extract main sections using regex
        sections = {
            'experiment_intent_summary': self._extract_section(text, r'##\s*1\.\s*Experiment Intent Summary', r'##\s*2\.'),
            'evidence_reasoning': self._extract_section(text, r'##\s*3\.\s*Evidence & Reasoning', r'##\s*4\.'),
            'overall_risk_level': 'MODERATE',  # Default
            'confidence_in_diagnosis': 'Medium confidence'  # Default
        }
        
        # Parse detected issues
        sections['detected_issues'] = self._parse_issues(text)
        
        # Parse root causes
        sections['root_causes'] = self._parse_root_causes(text)
        
        # Parse corrective actions
        sections['corrective_actions'] = self._parse_actions(text)
        
        # Parse reliability assessments
        sections['reliability_assessments'] = self._parse_reliability(text)
        
        # Extract risk level and confidence
        risk_match = re.search(r'overall.*risk.*level[:\s]+(\w+)', text, re.IGNORECASE)
        if risk_match:
            sections['overall_risk_level'] = risk_match.group(1).upper()
        
        conf_match = re.search(r'confidence in diagnosis[:\s]+(.+?)(?:\n|$)', text, re.IGNORECASE)
        if conf_match:
            sections['confidence_in_diagnosis'] = conf_match.group(1).strip()
        
        return sections
    
    def _extract_section(self, text: str, start_pattern: str, end_pattern: str = None) -> str:
        """Extract text between section headers"""
        start_match = re.search(start_pattern, text, re.IGNORECASE)
        if not start_match:
            return ""
        
        start_pos = start_match.end()
        
        if end_pattern:
            end_match = re.search(end_pattern, text[start_pos:], re.IGNORECASE)
            if end_match:
                return text[start_pos:start_pos + end_match.start()].strip()
        
        return text[start_pos:].strip()
    
    def _parse_issues(self, text: str) -> List[DetectedIssue]:
        """Parse detected issues from section 2"""
        issues = []
        
        # Match patterns like: ### Issue A: Title (SEVERITY)
        pattern = r'###\s*Issue\s+[A-Z]:\s*(.+?)\s*\((\w+)\)\s*\*\*Evidence:\*\*\s*(.+?)(?=###|##|\Z)'
        matches = re.finditer(pattern, text, re.DOTALL | re.IGNORECASE)
        
        for match in matches:
            title = match.group(1).strip()
            severity_str = match.group(2).strip().upper()
            evidence = match.group(3).strip()
            
            # Map severity
            try:
                severity = SeverityLevel(severity_str)
            except ValueError:
                severity = SeverityLevel.MEDIUM
            
            issues.append(DetectedIssue(
                title=title,
                severity=severity,
                description=evidence[:200],  # Truncate for description
                evidence=evidence
            ))
        
        return issues
    
    def _parse_root_causes(self, text: str) -> List[RootCause]:
        """Parse ranked root causes from section 4"""
        causes = []
        
        # Match patterns like: ### #1 - Title (X% confidence, Y impact)
        pattern = r'###\s*#(\d+)\s*-\s*(.+?)\s*\((\d+)%\s*confidence.*?\)\s*\*\*Mechanism:\*\*\s*(.+?)\s*\*\*Impact:\*\*\s*(.+?)(?=###|##|\Z)'
        matches = re.finditer(pattern, text, re.DOTALL | re.IGNORECASE)
        
        for match in matches:
            rank = int(match.group(1))
            title = match.group(2).strip()
            confidence = int(match.group(3))
            mechanism = match.group(4).strip()
            impact = match.group(5).strip()
            
            causes.append(RootCause(
                rank=rank,
                title=title,
                confidence_percent=confidence,
                mechanism=mechanism,
                impact=impact
            ))
        
        return sorted(causes, key=lambda x: x.rank)
    
    def _parse_actions(self, text: str) -> List[CorrectiveAction]:
        """Parse corrective actions from section 5"""
        actions = []
        
        # Match patterns like: **Action 1: Title**
        pattern = r'\*\*Action\s+\d+:\s*(.+?)\*\*\s*(.+?)\s*\*\*(?:Expected outcome|Purpose):\*\*\s*(.+?)(?=\*\*Action|\*\*|##|\Z)'
        matches = re.finditer(pattern, text, re.DOTALL | re.IGNORECASE)
        
        priority = "IMMEDIATE"
        for i, match in enumerate(matches):
            title = match.group(1).strip()
            description = match.group(2).strip()
            outcome = match.group(3).strip()
            
            # Switch to SECONDARY after first few actions
            if i >= 3:
                priority = "SECONDARY"
            
            actions.append(CorrectiveAction(
                priority=priority,
                title=title,
                description=description,
                expected_outcome=outcome
            ))
        
        return actions
    
    def _parse_reliability(self, text: str) -> List[ReliabilityAssessment]:
        """Parse reliability assessments from section 6"""
        assessments = []
        
        # Look for reliability table or list items
        # Pattern: "conclusion" | RELIABILITY | reasoning
        pattern = r'["|"](.+?)["|"]\s*[|]?\s*(UNRELIABLE|PARTIALLY[_ ]RELIABLE|RELIABLE)\s*[|]?\s*(.+?)(?=\n["|"]|##|\Z)'
        matches = re.finditer(pattern, text, re.DOTALL | re.IGNORECASE)
        
        for match in matches:
            conclusion = match.group(1).strip()
            reliability = match.group(2).strip().upper().replace(' ', '_')
            reasoning = match.group(3).strip()
            
            assessments.append(ReliabilityAssessment(
                conclusion=conclusion,
                reliability=reliability,
                reasoning=reasoning
            ))
        
        return assessments

