# -*- coding: utf-8 -*-
from journal_papers import JOURNAL_PAPERS

md_path = r"C:\Users\madhu\Downloads\metroAI\MetroAI_Design_Project_Report.md"
with open(md_path, "r", encoding="utf-8") as f:
    text = f.read()

lit_lines = [
    "# 2. LITERATURE REVIEW\n\n",
    "A systematic literature review encompassing ten (10) recent peer-reviewed research journals from premier scientific venues (IEEE Transactions, Elsevier, and IEEE Access) published exclusively between **2024 and 2026** was conducted to establish theoretical and algorithmic grounding for MetroAI.\n\n"
]

for p in JOURNAL_PAPERS:
    lit_lines.append(f"### Paper {p['num']}: {p['title']}\n")
    lit_lines.append(f"- **Journal / Article:** *{p['journal']}*, {p['citation']}\n")
    lit_lines.append(f"- **Year:** {p['year']}\n")
    lit_lines.append(f"- **Authors:** {p['authors']}\n")
    lit_lines.append(f"- **Abstract:** {p['abstract']}\n")
    lit_lines.append(f"- **Accomplishments and Limitations:** {p['accomplishments_limitations']}\n")
    lit_lines.append(f"- **Scope for MetroAI:** {p['scope']}\n\n")

lit_text = "".join(lit_lines)

s_marker = "# 2. LITERATURE REVIEW"
e_marker = "# 3. IDENTIFICATION OF THE PROBLEM / SCOPE OF THE PROJECT"
s_idx = text.find(s_marker)
e_idx = text.find(e_marker)

if s_idx != -1 and e_idx != -1:
    new_text = text[:s_idx] + lit_text + text[e_idx:]
    with open(md_path, "w", encoding="utf-8") as f:
        f.write(new_text)
    print("Updated MetroAI_Design_Project_Report.md successfully!")
else:
    print(f"Markers not found: {s_idx}, {e_idx}")
