# MNC resume and interview research

Research reviewed: 19 December 2026. Sources below are public company hiring guidance and university career-centre guidance. They are not private successful-candidate resumes, internal recruiter scorecards, hidden ATS rules, or a guarantee of selection.

## What the public evidence supports

### Resume structure and ATS readability
- Prefer a single-column, text-first document with standard section headings such as Education, Experience, Projects and Skills. Avoid tables, sidebars, icons, graphics and text boxes in the ATS version because they can disrupt extraction and reading order. Virginia Tech guidance: https://career.vt.edu/resources/applicant-tracking-systems-ats-friendly-resumes/ .
- Tailor content to the actual job description. Include a skill term only when the candidate can support it with coursework, projects, experience or another real example. The University of Maryland also recommends long-form and acronym forms where relevant, and warns against columns/tables: https://careers.umd.edu/find-jobs-internships/resumes-cover-letters/resume-how-to-guide .
- Keep an editable master and create a job-specific copy for each application. Confirm the employer's accepted file type before submitting; PDF preserves layout, while some application instructions may request DOCX. Never assume one file format is accepted everywhere.
- Write achievement bullets with action, technical context, individual contribution and a verifiable result. Use metrics only when the candidate can explain how they were measured. A student can use substantial academic/personal projects as evidence; do not fabricate internships or employment.

### Company-specific public signals (not universal rubrics)
| Employer | Public source | Evidence-based preparation signal |
|---|---|---|
| Google | Google technical internship interview preparation PDF: https://services.google.com/fh/files/misc/preparing_for_google_technical_internship_interviews.pdf | The published guide describes technical interviews, committee review and project matching for that internship process. It is a dated guide and must not be treated as the current process for every Google role or location. |
| Microsoft | https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing | Microsoft explicitly discusses problem solving, design, coding and testing; examples include algorithms, data structures and system design. Role-specific evaluation can vary. |
| Amazon | https://www.amazon.jobs/content/en/how-we-hire/university/sde-oa and https://www.amazon.jobs/content/en/how-we-hire/interview-prep/software-development-topics | University SDE assessments can include coding, workstyles and work simulation; Amazon lists programming, data structures, algorithms, OOD, databases, distributed computing, OS and networking as preparation topics. Check the actual OA invitation and job description. |
| Meta | https://www.metacareers.com/ | The public career portal is the authoritative starting point. CareerPilot does not assert a fixed interview loop or secret resume formula without a role-specific public source. |
| Apple | https://www.apple.com/careers/ | The team and live role posting must drive the resume. CareerPilot does not infer a universal Apple engineering rubric from the brand alone. |
| NVIDIA | https://www.nvidia.com/en-us/about-nvidia/careers/ | Match the exact software, systems, AI, hardware or performance requirements in the posting. Do not add specialist CUDA/ML/systems claims unless evidenced. |
| Adobe | https://www.adobe.com/careers/interviewing-at-adobe | Adobe describes application/profile review, talent conversation, hiring-manager interview and possible skills/team assessments. Technical assessments may include coding, system design or portfolio review; exact steps vary. |
| Salesforce | https://careers.salesforce.com/ | Use the live posting and official portal for role requirements. No universal entry-level process is asserted here without a directly relevant public source. |
| IBM | https://www.ibm.com/in-en/careers/application-process | IBM describes role-dependent structured/behavioural interviews and encourages candidates to explain their own contribution and outcomes; technical candidates may practise coding assessments. |
| Atlassian | https://www.atlassian.com/company/careers/resources/applying/early-careers-interview-guide | Its early-careers guide describes a role-dependent assessment and interview loop, often including craft-specific and behavioural/values discussions. It recommends tailored resumes, evidence from projects/education/competitions, clear contact details and concise 1–2 page resumes. |

## How the app should interpret a job description

1. Parse pasted job text locally; do not send resume content to a third-party service.
2. Separate extracted terms from evidence found in the candidate's profile. This initial implementation uses simple token overlap, not semantic understanding.
3. Display missing terms as prompts to review, never as suggestions to falsely add skills.
4. A keyword match does not establish proficiency, qualification, eligibility or ATS ranking. The recruiter and employer's system determine evaluation.
5. Compare requirements against the exact role level, location, graduation date and eligibility requirements. A role that asks for a different graduation year or work authorization may not be suitable even if the technical keywords match.

## Resume data integrity rules

- Keep one master profile and separate named, job-specific versions.
- Store the target company, role and source URL with each saved version where available.
- Use standard section headings and selectable text in the ATS layout.
- Students should foreground education, relevant projects, technical skills and verifiable leadership/competition evidence where applicable.
- Do not invent internships, employers, awards, certifications, responsibilities, metrics or project users.
- Preserve user-entered wording unless the user asks for editing; prompt for missing facts rather than generating them.
- Browser print-to-PDF and Word-compatible RTF are convenience exports. The candidate must inspect the final document and obey the employer's accepted file format and size limits.

## Current implementation scope and known limits

Resume Studio builds a text-first preview from the master profile, education, projects, experience, skills and certifications; offers browser print-to-PDF, plain text and RTF export; and supports local named versions. The JD term comparison is a transparent local heuristic. The separate ATS checker is also a weighted checklist heuristic, not a commercial ATS parser, vendor score or selection predictor.

The MNC Playbook links official career portals and summarizes only public guidance cited above. Meta, Apple, NVIDIA and Salesforce cards intentionally direct users to the actual job posting rather than claiming unsupported company-specific hiring rules. Automated job feeds, PDF/DOCX import, native DOCX export, and verified live role eligibility checks are not included yet.
