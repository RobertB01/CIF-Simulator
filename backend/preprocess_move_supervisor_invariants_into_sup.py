#!/usr/bin/env python3
"""
Preprocess a specification file:
  - Only modify the supervisor automaton "sup" by extending its edge guards.
  - All supervisor invariant lines are removed.
  
Usage:
  Drag one or more files onto this script.
"""

import sys
import re
import os

def process_specification(content):
    invariant_needs_pattern = re.compile(
        r'^supervisor invariant\s+([^\s]+)\s+needs\s+(.+?);', re.IGNORECASE)
    invariant_disables_pattern = re.compile(
        r'^supervisor invariant\s+(.+?)\s+disables\s+([^\s]+);', re.IGNORECASE)
    
    needs_invariants = {}
    disables_invariants = {}
    
    output_lines = []
    
    for line in content.splitlines():
        stripped = line.strip()
        if stripped.lower().startswith("supervisor invariant"):
            m_needs = invariant_needs_pattern.match(stripped)
            if m_needs:
                edge_name = m_needs.group(1).strip()
                condition = m_needs.group(2).strip()
                needs_invariants.setdefault(edge_name, []).append(condition)
                continue
            m_disables = invariant_disables_pattern.match(stripped)
            if m_disables:
                condition = m_disables.group(1).strip()
                edge_name = m_disables.group(2).strip()
                disables_invariants.setdefault(edge_name, []).append(condition)
        else:
            output_lines.append(line)
    
    content_no_invariants = "\n".join(output_lines)
    
    sup_pattern = re.compile(
        r'(supervisor automaton sup:\s*\n)(.*?)(\nend)', 
        re.IGNORECASE | re.DOTALL)
    
    def modify_sup_block(match):
        header = match.group(1)
        body = match.group(2)
        footer = match.group(3)
        
        new_body_lines = []
        edge_pattern = re.compile(
            r'^(\s*edge\s+)([^\s]+)(\s+when\s+)(.+?);(\s*)$', re.IGNORECASE)
        
        for line in body.splitlines():
            edge_match = edge_pattern.match(line)
            if edge_match:
                prefix = edge_match.group(1)
                edge_name = edge_match.group(2)
                when_part = edge_match.group(3)
                guard = edge_match.group(4)
                suffix = edge_match.group(5)
                
                if edge_name in needs_invariants:
                    for cond in needs_invariants[edge_name]:
                        guard = f"{guard} and ({cond})"
                
                if edge_name in disables_invariants:
                    for cond in disables_invariants[edge_name]:
                        guard = f"{guard} and (not ({cond}))"
                
                new_line = f"{prefix}{edge_name}{when_part}{guard};{suffix}"
                new_body_lines.append(new_line)
            else:
                new_body_lines.append(line)
        new_body = "\n".join(new_body_lines)
        return header + new_body + footer

    processed_content = sup_pattern.sub(modify_sup_block, content_no_invariants)
    return processed_content

def main():

    for filepath in sys.argv[1:]:
        if not os.path.isfile(filepath):
            print(f"file not found: {filepath}")
            continue
        
        with open(filepath, 'r') as infile:
            content = infile.read()
        
        processed = process_specification(content)
        
        base, ext = os.path.splitext(filepath)
        new_filename = f"{base}_no_supervisor_invariants.cif"
        with open(new_filename, 'w') as outfile:
            outfile.write(processed)
        print(f"Processed")

if __name__ == '__main__':
    main()
