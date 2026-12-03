# 02 — Indian legal and compliance requirements affecting scope and price

Project: Nirvana Care, Digital Eye Screening Report Generation System (PRD v1.0, 3 Dec 2026)
Researched: 2026-12-03. **This is research, not legal advice.** Every item marked "lawyer to confirm" needs a qualified Indian lawyer before it goes into a contract or into the client's privacy notice.

Labels:
- **[V]** verified from a primary or official source I opened (URL in the Sources list)
- **[S]** secondary source (law firm, news, vendor blog); not checked against the primary text
- **[EST]** my own reasoning or estimate
- **[NF]** not found or could not open

---

## 0. Bottom line for the quotation (short version)

1. **Two privacy regimes apply in the build period.** IT Act s.43A plus the SPDI Rules 2011 apply **now**. DPDP core obligations start **13 May 2027** (18 months after the Gazette of 13 Nov 2025). The MVP will go live around Jan–Feb 2027, so it must be **DPDP-ready on day one**. Otherwise it needs rework within about 4 months. [V]/[S] (details in §1.1)
2. **Roles.** Nirvana Care is almost certainly a **Data Fiduciary** (possibly jointly with each corporate client). The software vendor is a **Data Processor**, but only if it processes strictly on instructions and never uses the data for its own purposes, such as model training. The fiduciary carries the DPDP penalties. The vendor's exposure comes through the contract (indemnity), CERT-In directions and IT Act s.72A. [V]/[EST]
3. **Compliance features add real scope.** The base PRD already has RBAC, encryption and an audit log. DPDP still needs: a consent/authorization register; a gate that blocks HR from individual reports unless the employee has authorized it; a disclosure log; tools for rights requests and grievances; a retention and erasure engine with a 1-year log hold; India-region hosting; and breach-response support. My estimate is **about 20–30 extra person-days in the MVP** and about 15–25 more in Phase 2. [EST]
4. **HR access to individual eye reports should be off by default.** Show aggregates only, and release an individual report to HR only with a separate, specific, recorded employee authorization. [EST, lawyer to confirm]
5. **Not a medical device** in its current scope. CDSCO's final Medical Device Software guidance (Doc CDSCO/MD/GD/MDSW/01/2026) explicitly excludes software that does "transfer, storage, archive data, convert, format, communication, simple search". **Phase 3/4 "AI insights" or risk flags could change that.** [V]
6. **ABDM/ABHA is optional.** It is not needed for the MVP. If wanted later, quote it as a separate work package (M1–M3 milestones, FHIR, security audit; months, not weeks). [S]
7. **Out of the vendor's scope, owned by the client:** privacy notice and consent text, the legal basis for HR sharing, retention periods, grievance officer/DPO, breach notification to the Board and employees, CERT-In reporting as fiduciary, and contracts with Forus and the corporate clients. [EST]

---

## 1. DPDP Act 2023 and DPDP Rules 2025

### 1.1 Dates (verified where possible)

| Item | Date | Label |
|---|---|---|
| DPDP Act enacted (Act 22 of 2023) | 11 Aug 2023 (PIB: "Parliament enacted ... on 11 August 2023"; Gazette copy digitally signed 12 Aug 2023) | [V] |
| DPDP Rules 2025 notified, **G.S.R. 846(E)** | Gazette dated **13 Nov 2025** (Gazette No. 760, Thursday 13 Nov 2025; digitally signed 14 Nov 2025). PIB says "notified on 14 November 2025". The two dates differ by one day. Treat 13 Nov as the Gazette date. | [V] |
| Rule 1(2): Rules 1, 2, 17–21 (definitions, Data Protection Board) | in force on publication (13 Nov 2025) | [V] |
| Rule 1(3): Rule 4 (Consent Manager registration) | "one year after the date of publication", i.e. about **13 Nov 2026** (already in force today) | [V] text; date arithmetic [EST] |
| Rule 1(4): **Rules 3, 5–16, 22, 23** (notice, security safeguards, breach intimation, retention, children, SDF, rights, cross-border) | "eighteen months after the date of publication", i.e. about **13 May 2027** (some commentators say 14 May; lawyer to confirm the exact day) | [V] text; date [S]/[EST] |
| Act sections, commencement notification **G.S.R. 843(E)**, 13 Nov 2025 | Immediate: s.1(2), 2, 18–26, 35, 38–43, 44(1), 44(3). One year: s.6(9), 27(1)(d). Eighteen months: s.3–17 (incl. s.8 fiduciary duties, s.9 children, s.10 SDF, s.11–14 rights, s.16 transfers), 27 (rest), 28–34 (incl. **s.33 penalties**), 36, 37, **44(2)** (omits IT Act s.43A) | [S] (TeamLease RegTech, Taxmann). I could not open the Gazette PDF of G.S.R. 843(E). [NF] |
| Proposal to shorten the 18 months to 12 | MeitY consulted on this in Jan–Feb 2026 (move to 13 Nov 2026). As of late Oct 2026, one secondary source found **no Gazette amendment**; 13 May 2027 stands | [S] |
| DPDP (Removal of Difficulties) Order 2026 | Reported as issued 5 Oct 2026 / gazetted 7 Oct 2026. Textual fixes only: s.9(1) "of a person with disability"; s.10(2)(c)(ii) "audit" becomes "data audit". It does **not** change commencement dates. | [S] (India Briefing); Gazette text [NF] |

**Practical reading [EST]:** Today (3 Dec 2026) the DPDP fiduciary duties and penalties are not yet enforceable. The IT Act s.43A + SPDI Rules 2011 are. The Act's own transition rule already bites on data collected before commencement: s.5(2) says that for consent given before commencement, the fiduciary must give a notice "as soon as it is reasonably practicable" [V]. Reports collected from screening camps in early 2027 will therefore need DPDP-grade notice and consent evidence anyway. Because MeitY has already tried once to shorten the window, the schedule risk is real. **Build to DPDP from the start.**

### 1.2 Who is the Data Fiduciary and who is the Data Processor here?

Definitions [V]: a Data Fiduciary "alone or in conjunction with other persons determines the purpose and means of processing" (s.2(i)). A Data Processor "processes personal data on behalf of a Data Fiduciary" (s.2(k)). The Act applies to personal data collected in non-digital form and digitised later (s.3(a)(ii)), so scanned paper reports are covered.

| Party | Likely role | Reasoning |
|---|---|---|
| **Nirvana Care** | **Data Fiduciary** | Decides the purpose (preventive-health records, history, future dashboard and analytics) and the means (its template, storage, sharing channels). Shares reports directly with employees. Will hold longitudinal records across clients. [EST] |
| **Corporate client (employer)** | **Joint fiduciary, or a separate fiduciary** | It commissions the screening for its employees and receives HR/EHS summaries. If it decides what is collected and why, it is a joint fiduciary with Nirvana Care. Once it receives data for its own HR/EHS use, it is a separate fiduciary for that data. Which applies depends on the Nirvana Care–client contract. [EST, lawyer to confirm] |
| **Forus Health / screening partner** | Fiduciary for its own clinical record, **or** Nirvana Care's processor | Depends on the Nirvana Care–Forus contract. Forus keeps its own report and the optometrist's record, which points to fiduciary status for its clinical role. [EST] |
| **Software vendor (us)** | **Data Processor** | Only while it (a) processes on documented instructions, (b) does not reuse the data, e.g. for training extraction or LLM models, benchmarking or marketing, and (c) does not decide purposes. If it breaks any of these, it risks being treated as a fiduciary for that processing. [EST] |
| Cloud host, OCR/LLM API, email/WhatsApp provider | Sub-processors | The DPA must list them and flow down the obligations. [EST] |

What the law puts on each [V, Act s.8]:
- The fiduciary is responsible "irrespective of any agreement to the contrary" for processing done "by it or on its behalf by a Data Processor" (s.8(1)).
- The fiduciary may use a processor "only under a valid contract" (s.8(2)).
- The fiduciary must protect personal data, including processing by a processor, through "reasonable security safeguards" (s.8(5)). It must notify breaches to the Board and to affected principals (s.8(6)). It must erase data and "cause its Data Processor to erase" when consent is withdrawn or the purpose is served (s.8(7)).
- If data is used for a decision affecting the principal or disclosed to another fiduciary, the fiduciary must ensure "completeness, accuracy and consistency" (s.8(3)). The PRD's human-verification step directly supports this.
- Rule 6(1)(f) requires an "appropriate provision in the contract ... between such Data Fiduciary and such a Data Processor ... for taking reasonable security safeguards." [V]
- The DPDP Act puts almost no direct statutory duties on processors. The penalty Schedule items 1–4 target fiduciary obligations [V]. The processor's exposure is contractual (indemnity), plus CERT-In directions (which apply to any "body corporate") and IT Act **s.72A**, which is not repealed. s.44(2) omits only s.43A and amends s.81 and s.87 [V]. s.72A covers disclosure of personal information in breach of a lawful contract by a service provider (up to 3 years' imprisonment and/or a fine of up to Rs 5 lakh) [S, text not opened].

### 1.3 What the SOFTWARE must support (mapped to the law)

| Obligation | Legal source | What the software needs | Label |
|---|---|---|---|
| **Notice** before or with the consent request. It must stand alone, be in clear language, list the personal data item by item, and state the specified purpose and the goods/services enabled. It must give a link to withdraw consent (as easily as it was given), to exercise rights and to complain to the Board. | Act s.5; Rule 3 | Store **versioned notice texts** per client and purpose. Record which version each employee saw. In Phase 2 (employee portal), show the notice and the withdraw/rights links. | [V] |
| Notice and consent available in **English or any Eighth-Schedule language** | s.5(3), s.6(3) | Templates must support multiple languages (at least English + Hindi; others per client) | [V] |
| **Consent** must be "free, specific, informed, unconditional and unambiguous with a clear affirmative action", and limited to the data needed. It can be withdrawn at any time, after which processors must stop. | s.6(1), (4), (6) | **Consent/authorization register**: per employee, per purpose (screening report, storage/history, HR individual sharing, WhatsApp/email delivery, analytics). Fields: method (paper form scan, OTP, portal), timestamp, notice version. Withdrawal must stop the downstream actions. | [V] law; design [EST] |
| **Burden of proof** on the fiduciary to show that notice and consent were given | s.6(10) | Consent evidence must be **retrievable and exportable** (e.g. scanned camp consent form linked to the screening record) | [V] |
| **Legitimate use** without consent, including "for the purposes of employment ... or provision of any service or benefit sought by a Data Principal who is an employee" | s.7(i) | This may cover the *employer's* processing of an employee-requested health benefit. It is **not** a clear basis for showing individual clinical results to HR (see §3). Do not build the system on the assumption that consent is unnecessary. | [V] text; application [EST, lawyer] |
| **Security safeguards (minimum)**: encryption/obfuscation/masking/tokens; access control; "visibility on the accessing of such personal data, through appropriate logs, monitoring and review"; backups for continuity; **retain such logs and personal data for one year**; a contract clause with the processor; technical and organisational measures | Rule 6(1)(a)–(g) | Encryption at rest (KMS) and in transit (TLS 1.2+). RBAC + per-company isolation. **Access log of every view/download/share/edit** (not only edits). Log monitoring and alerting. Backups with restore tests. Log retention ≥ 1 year. | [V] |
| **Log and data retention floor**: retain "such personal data, associated traffic data and other logs of the processing for a minimum period of one year from the date of such processing", then erase unless another law requires more. Illustration Case 2: the fiduciary must ensure its cloud processor also retains them for at least one year. | Rule 8(3) | Erasure must work as **"erase from active use, hold for the remaining legal period, then purge"**. Logs must be kept ≥ 1 year even after account or record deletion. | [V] |
| **Breach intimation to each affected principal** "without delay", via their user account or registered contact: nature, extent, timing, likely consequences, mitigation, steps they can take, contact person | Rule 7(1) | Ability to **identify affected employees quickly** (from access logs) and **bulk-notify** them by email/SMS. Breach-response runbook. | [V] |
| **Breach intimation to the Board**: "without delay" a description; **within 72 hours** detailed information, causes, mitigation, findings on who caused it, remedial measures, report on intimations sent | Rule 7(2) | Forensic-quality logs. Incident timeline export. The processor must notify the fiduciary fast enough to meet this (contract SLA, §6). | [V] |
| **Erasure** on withdrawal or when the purpose is no longer served, and the fiduciary must cause the processor to erase | s.8(7) | **Retention policy engine**: per company and per record type, scheduled purge, deletion of the original + generated PDFs + backups (with a note on the backup rotation window), deletion certificate/report | [V] law; design [EST] |
| Third Schedule fixed deemed-purpose-ended periods (3 years, with a 48-hour pre-erasure notice) | Rule 8(1)–(2), Third Schedule | Applies **only** to large e-commerce, online gaming and social media classes. **Not applicable** to Nirvana Care. | [V] |
| **Contact person/DPO** published, and named in every rights response | s.8(9); Rule 9 | Configurable "privacy contact" field shown on the report PDF footer, the portal and emails | [V] |
| **Grievance redressal**, response within a period "not exceeding ninety days" | s.8(10), s.13; Rule 14(3) | **Grievance/request tracker** with a 90-day SLA clock (internal target much shorter). Phase 2 employee self-service; MVP admin-logged. | [V] |
| **Right to access**: summary of the data and processing, **identities of all other fiduciaries and processors it was shared with** | s.11 | **Disclosure log** (which HR user, which channel, which recipient). One-click export of an employee's data and history. | [V] |
| **Correction, completion, updating, erasure** | s.12 | Admin edit with reason + audit trail. Erasure flow with legal-hold logic. Clinical values are corrected only against the source document. | [V] |
| **Nomination** of another person to exercise rights | s.14; Rule 14(4) | Field for a nominee (Phase 2) | [V] |
| **Children** (under 18): verifiable parental consent; no tracking or behavioural monitoring | s.2(f), s.9; Rule 10 | Employees are normally adults. Still: **capture age/DOB and block or flag under-18 records** for manual handling. If Phase 3 adds dependants' check-ups, build a parental-consent workflow then. Exemption: clinical establishments and healthcare professionals providing health services "to the extent necessary for the protection of her health" (Fourth Schedule Part A). Whether Nirvana Care qualifies is a lawyer question. | [V] law; [EST] applicability |
| **Cross-border transfer**: allowed unless the Central Government restricts transfer to a notified country (s.16). Rule 15: must meet any government order about making data available to a foreign State. s.16(2): stricter sectoral laws prevail. | s.16; Rule 15 | No country has been notified as far as I found [NF]. **Recommendation: host and process in India** (cloud India region; OCR/LLM in an India region where available). This also satisfies CERT-In logs-in-India and removes a sales objection. | [V] law; [EST] design |
| **Significant Data Fiduciary (SDF)**: if notified, a DPO based in India, an independent data auditor, a DPIA + audit every 12 months, due diligence that "algorithmic software" does not risk principals' rights, and possible localisation of specified data | s.10; Rule 13 | Nirvana Care is **unlikely** to be notified soon. No SDF has been notified as far as I found [NF]. A law firm lists healthcare and AI among *predicted* sectors [S]. Design so a DPIA is easy: data-flow diagram, model/LLM documentation, field-level data inventory. | [V] law; [S]/[EST] risk |

### 1.4 Penalties (DPDP Act Schedule, s.33) [V]

| Breach | Maximum penalty |
|---|---|
| Failure to take reasonable security safeguards (s.8(5)) | Rs 250 crore |
| Failure to notify the Board / principals of a breach (s.8(6)) | Rs 200 crore |
| Children's obligations (s.9) | Rs 200 crore |
| SDF obligations (s.10) | Rs 150 crore |
| Data Principal duties (s.15) | Rs 10,000 |
| Any other provision of the Act or Rules | Rs 50 crore |

These fall on the **Data Fiduciary**. s.33 commences with the 18-month tranche [S]. A vendor faces these amounts *indirectly*: the client will try to pass them on through an uncapped data-protection indemnity. That makes the **liability cap the most important price-related contract term** (§6). [EST]

---

## 2. Is health data special? Localization? Other overlapping rules

### 2.1 DPDP
- DPDP has **no separate "sensitive personal data" category**. Health data is ordinary "personal data" (s.2(t) defines personal data simply as data about an identifiable individual) [V]. Health is still treated as higher risk in practice: "volume and sensitivity" is a factor for SDF notification (s.10(1)(a)) [V], and the healthcare exemption appears in the children's rules [V].
- **No DPDP localization requirement for health data** at present. Localization can arise only for SDFs, for data specified by the government on a committee's recommendation (Rule 13(4)) [V], or through a stricter sectoral law (s.16(2)) [V].

### 2.2 IT Act s.43A + SPDI Rules 2011 (in force until about 13 May 2027)
- SPDI Rule 3 lists "physical, physiological and mental health condition" and "**medical records and history**" as sensitive personal data or information [V].
- Obligations [V]: privacy policy on the website (r.4); **consent "in writing through letter or Fax or email"** before collecting SPDI (r.5(1)); collect only for a lawful, necessary purpose (r.5(2)); tell the person the purpose, recipients and the name and address of the collecting and retaining agency (r.5(3)); retain no longer than needed (r.5(4)); allow review and correction (r.5(6)); option to refuse or withdraw (r.5(7)); **Grievance Officer, redress within one month** (r.5(9)); disclosure to third parties only with prior permission or under contract or law (r.6); transfer only to an entity with the same level of protection, and only if necessary for the contract or consented to (r.7); a documented information-security programme, with **IS/ISO/IEC 27001** named as one compliant standard and an audit "at least once a year" for the deemed-compliance route (r.8).
- MeitY's clarification of 24 Aug 2011 (press note): a body corporate processing SPDI **under contract for another entity** is not subject to r.5 and r.6. Those stay with the entity that deals directly with the individual [S] (insideprivacy/Hunton/Nishith Desai; I could not open the PIB note).
- **Repeal timing:** DPDP s.44(2) omits IT Act s.43A and clause (ob) of s.87(2), the rule-making power for the SPDI Rules [V]. s.44(2) is in the 18-month tranche [S]. So **s.43A and the SPDI Rules apply until about 13 May 2027, then lapse** [S/EST, lawyer to confirm]. Secondary sources disagree on the wording ("repealed" vs "continue for 18 months"). The commencement schedule supports the "continue until May 2027" reading.
- **Impact on the MVP [EST]:** written or email consent for collecting medical data is needed now, together with a privacy policy and a grievance officer. That is the client's responsibility. The software should store the evidence.

### 2.3 CERT-In Directions under IT Act s.70B(6), 28 Apr 2022 [V]
These apply to "service providers, intermediaries, data centres, **body corporate** and Government organisations", which covers both Nirvana Care **and the vendor**.
- (i) Sync all ICT system clocks to **NIC or NPL NTP** servers (or a source that does not deviate from them).
- (ii) Report the listed cyber incidents (incl. data breach, data leak, unauthorised access) to CERT-In **within 6 hours** of noticing them.
- (iii) Designate a **Point of Contact** with CERT-In.
- (iv) Enable logs of all ICT systems and keep them for a **rolling 180 days "within the Indian jurisdiction"**.
- Effective 60 days after issue.
- CERT-In FAQs (May 2022) reportedly allow a copy of logs to be stored abroad if provided to CERT-In in reasonable time. The FAQs are not binding [S].
- **Interaction with DPDP Rule 6/8 [EST]:** keep logs for **≥ 1 year (DPDP), with ≥ 180 days in India (CERT-In)**. The simplest approach is **1 year, India region**.

### 2.4 ABDM Health Data Management Policy (HDMP)
- MoHFW issued it 14 Dec 2020 as a "guidance document" setting minimum standards for **ABDM (formerly NDHM) ecosystem participants** [S]. A draft v2 (April 2022) exists [S].
- I could **not open** the official PDF (abdm.gov.in timed out) to check for a localization clause [NF]. **Do not claim that HDMP mandates localization** without reading it.
- If the product does not join ABDM, the HDMP is at most good-practice guidance [EST].

### 2.5 Not law
DISHA (Digital Information Security in Healthcare Act) was only a 2018 draft. I found no evidence that it was enacted [EST/NF]. Do not cite it as a requirement.

---

## 3. Employer (HR/EHS) access to individual employee eye reports

What the law says:
- DPDP s.7(i) allows processing without consent "for the purposes of employment ... or provision of any service or benefit sought by a Data Principal who is an employee" [V]. This plausibly covers the employer *arranging* a health-screening benefit. It does **not** clearly cover HR *viewing individual clinical results* (refraction, colour-vision deficiency, remarks). The purpose-limitation and data-minimisation principles cut against it (PIB summary of the 7 principles [V]; s.6(1) "limited to such personal data as is necessary" [V]).
- SPDI r.6 (until about May 2027): disclosure of medical data to a third party (HR) needs **prior permission** of the individual, unless agreed in the contract with the individual or required by law [V].
- Medical ethics: IMC Regulations 2002, reg. 7.14, bars a registered medical practitioner from disclosing patient secrets [S, IJME copy]. This applies to doctors. Optometrists come under the NCAHP regime (registration regulations reportedly published 15 Sep 2026) [S]. Confidentiality expectations are similar in substance [EST].
- Statutory medical exams: the OSH Code 2020 (in force 21 Nov 2025 [S, PIB]) gives an employer duty of free annual health check-ups. PIB describes it as "workers above 40". PRS reports that the OSH Central Rules 2026 (notified 8 May 2026) limit the annual-exam duty to dock and construction workers aged 40+ [S]. For **safety-critical roles** (drivers, crane/forklift operators), the employer may have a legitimate need for a **fit/unfit or follow-up-needed outcome**, not the full clinical record [EST].

**Recommended authorization model (to put in the quotation as configurable, not as legal advice) [EST]:**
1. **Default: HR/EHS sees aggregates only.** Examples: participation %, % referred for follow-up, % with colour-vision deficiency, by site and department, with **small-cell suppression** (hide any group with fewer than about 5 people) to prevent re-identification.
2. **Individual report to HR only if** the employee has given a **separate, specific, recorded authorization** for "share my eye report with <company> HR/EHS". It must be revocable. Revocation removes HR access going forward, and every HR view goes into the disclosure log.
3. **Optional "fitness outcome only" mode** for EHS on safety-critical roles: HR sees "Follow-up recommended: Yes/No" without values. The client's lawyer and occupational-health physician must decide this. Do not ship it as a default.
4. The **employee always gets their own report** (right of access, s.11).
5. Per-company configuration of the above, so each corporate contract can set its own policy.

This turns the PRD's "subject to authorization" into a concrete feature: a consent flag + permission gate + disclosure log + aggregate dashboard with suppression. **Impact on price:** about 3–5 pd in the MVP (data model + gate), and the dashboard suppression logic in Phase 2. [EST]

---

## 4. Clinical and regulatory angle

### 4.1 Re-branding a partner's optometry report
- The PRD already has the right rules: no fabricated signature, diagnosis or prescription; keep source attribution; do not imply Nirvana Care performed the test (PRD §3, §8). These rules also reduce legal risk:
  - presenting someone else's clinical findings as your own may count as misleading the consumer (Consumer Protection Act 2019, unfair trade practice) [EST, not researched in depth];
  - a fabricated professional signature could be a forgery issue [EST];
  - the partner's report format or content may be protected by its contract or copyright [EST].
- **Software requirements [EST]:**
  - The generated PDF must carry a fixed **attribution block**: "Screening performed by <provider>, <optometrist name, qualification/registration no. if on the source>, on <date>. Report digitised and formatted by Nirvana Care from the source document <ID>."
  - Keep the **prescription-validity statement verbatim**.
  - Show "Not recorded" for missing fields.
  - Optionally attach or link the **original source PDF**.
  - Signature: reproduce it only as an image cropped from the source, with the provenance logged, or not at all. **Never generate one.**
- The client must have **written permission from Forus (and each partner)** to reproduce and re-brand report content. This is a client-owned contractual item.

### 4.2 Medical-record retention
- IMC Regulations 2002, reg. 1.3.1: "Every physician shall maintain the medical records pertaining to his/her **indoor patients** for a period of **3 years**". Reg. 1.3.2: copies to be issued within 72 hours of request [S] (IJME copy; the NMC page returned 404 or redirects). The NMC 2023 RMP Regulations were held in abeyance on 23 Aug 2023, with the 2002 Regulations continuing [S].
- **Applicability [EST]:** this governs *physicians* and *indoor* patients. It does **not directly** apply to an optometrist screening camp or to a reporting platform. It is still a useful lower benchmark.
- Clinical Establishments (Registration and Regulation) Act 2010 applies only in states and UTs that adopted it. If Nirvana Care or its camps count as a "clinical establishment" there, record-keeping standards may apply [EST, not verified; lawyer to confirm].
- **Software:** a **configurable retention period** per company and record type (no hard-coded value), a legal-hold flag, and DPDP's 1-year log floor (Rule 8(3)). **The client decides the period.** [EST]

### 4.3 Is this Software as a Medical Device (CDSCO)?
- CDSCO's final **Guidance Document on Medical Device Software, Doc No. CDSCO/MD/GD/MDSW/01/2026** (reportedly released 21 Jul 2026 [S]; I opened and read the PDF [V]), §5.2 "Software that are NOT covered under the MDR-2017", lists among others:
  - "Software that perform actions such as transfer, storage, archive data, convert, format, communication, simple search, compression";
  - "Software that alter the representation of data for embellishment/cosmetic or compatibility purposes";
  - HIS/CIS that "store and transfer patient information" [V].
- The guidance also says it is for awareness only, and readers must refer to the statute (Drugs and Cosmetics Act, MDR 2017) [V].
- **Assessment [EST]:**
  - **MVP and Phase 2** (extract, human-verify, format, store, share) fall within the excluded "convert/format/store/transfer" category, so they are **not a medical device**.
  - **Risk points:** the guidance's in-scope examples include software that "may suggest or exclude medical conditions" and "AI/ML-based tool intended for triage, and/or screening" [V].
    - Phase 3/4 "AI insights", automatic "abnormal" flags, or risk scores that go beyond the source's own wording could make the software a medical device.
    - The colour-vision "result" and remarks must be **copied from the source**, never computed by us.
  - **Contract wording:** the product's intended-use statement must say it does not diagnose. Any future clinical-decision feature is a separate regulatory assessment (and price).

---

## 5. ABDM / ABHA integration

- **Relevance:** **Optional.** Nothing found makes ABDM participation mandatory for a private corporate-wellness reporting tool [EST]. The ABDM HDMP binds only ecosystem participants [S].
- **What it would involve if the client wants it later [S, vendor blogs and ABDM dev-forum; verify against sandbox.abdm.gov.in]:**
  - **M1:** ABHA creation and verification (link the employee's ABHA number).
  - **M2:** act as a **Health Information Provider (HIP)**. Push or link Nirvana Care reports into the employee's ABHA PHR app through ABDM consent flows (care contexts, FHIR R4 bundles per the NRCeS profiles).
  - **M3:** act as a **Health Information User (HIU)**. Request past records with consent (e.g. previous eye tests from hospitals).
  - Sandbox, then functional testing by an NHA-empanelled agency and a security audit ("Safe-to-Host" certificate), then production keys.
  - The facility must be registered on the **Health Facility Registry (HFR)**, and professionals possibly on the HPR.
  - Vendor-reported timelines are about 5–10 months for M1–M3 greenfield [S]. Treat these as rough.
- **Recommendation [EST]:**
  - Keep it **out of MVP and Phase 2**.
  - Design the data model to be **FHIR-mappable** (observations per eye, LOINC-style codes later), so a future HIP adapter is a bounded add-on.
  - Quote ABDM as a separate, separately-estimated work package with third-party testing and audit fees as pass-through.
  - Benefit: employees could carry their records independently of Nirvana Care, which supports portability.

---

## 6. Contracts the vendor should have with Nirvana Care (Indian practice; all [EST] unless marked)

### 6.1 Data Processing Agreement (DPA) or data-protection schedule in the MSA
Required in substance by DPDP s.8(2) "valid contract" and Rule 6(1)(f) security clause [V]. Include:
1. Roles: client = Data Fiduciary; vendor = Data Processor; processing **only on documented instructions**; scope, data categories, purposes.
2. **No secondary use**: no training of the vendor's or any third party's models on client data; no analytics or marketing use. The **LLM/OCR provider must be configured for no data retention or training**, where the provider allows it.
3. **Sub-processor list** (cloud region, OCR, LLM, email/SMS, WhatsApp BSP), with prior notice of changes and flow-down of terms.
4. **Data location: India**. Any transfer abroad (e.g. an LLM API without an India region) only with written client approval.
5. Security measures annex mirroring Rule 6(1)(a)–(g): encryption, access control, logging ≥ 1 year, backups, VAPT.
6. **Breach notice to the client** without undue delay, with a specific outer limit agreed in the contract (e.g. a few hours from confirmation). This lets the client meet DPDP "without delay" + 72 h to the Board [V] and its own 6-hour CERT-In clock [V]. The vendor separately meets its own CERT-In duty as a body corporate.
7. Assistance with rights requests (access/correction/erasure/grievance) within an SLA well inside 90 days [V].
8. **Return and erasure at end of contract**, with a deletion certificate. Rule 8(3) 1-year log hold allowed. The client decides how backups expire.
9. Personnel confidentiality, least-privilege access to production, logged support access.
10. Audit rights: a reasonable, scheduled audit, or acceptance of a third-party VAPT/ISO report instead.

### 6.2 NDA
Mutual. It covers the PRD, the partner report formats and the client's corporate customer list. It survives termination (typically 2–5 years; personal data indefinitely).

### 6.3 Liability
Indian Contract Act s.73/74 allow agreed caps and liquidated damages. Courts award "reasonable compensation" up to the stated amount under s.74 [S, general knowledge, not opened]. Common IT-services practice:
- general cap = fees paid in the preceding 12 months;
- exclusion of indirect and consequential loss and of lost profit;
- a **separate "super-cap" for data-protection breaches** (a multiple of annual fees), **not unlimited**;
- uncapped only for fraud, wilful misconduct and the vendor's own IP infringement.
- **The client stays liable for its fiduciary obligations** (notice, consent, legal basis, HR sharing policy, retention decisions). The vendor must not indemnify for those.

### 6.4 IP ownership
Under the Copyright Act 1957, the author is the first owner (s.17) and assignment must be **in writing, signed**, specifying rights, duration and territory (s.19) [S]. Typical structure:
- custom code is assigned to the client **on full payment**;
- the vendor keeps **background IP** (frameworks, reusable components, extraction tooling) and grants the client a perpetual, royalty-free licence;
- open-source components stay under their own licences (the vendor provides a list);
- the client owns all data, templates and brand assets.

### 6.5 Source-code escrow
Usually **not needed** if the client receives the full source and deployment scripts on each milestone payment, which is the normal pattern for a commissioned build. Relevant only if the vendor keeps the IP or hosts the product as a SaaS. If so, use a third-party escrow agent with release triggers (insolvency, failure to support). The client pays the agent's fee.

### 6.6 Other
- **AMC/SLA** for hosting and support, with security patching included.
- **Acceptance criteria** tied to the PRD's critical tests.
- Change-request process for regulatory changes. DPDP Rules or MeitY orders changing mid-project are likely, so price them as CRs, not fixed scope.
- Governing law and seat of arbitration (Arbitration and Conciliation Act 1996).
- Optional cyber-insurance on the vendor side.

---

## 7. Compliance features for the quotation, and what the client must own

### 7.1 MVP: must-have (vendor builds)

| # | Feature | Why | Effort (pd) [EST] |
|---|---|---|---|
| 1 | India-region hosting (DB, object storage, backups, logs); OCR/LLM in an India region or with written approval | CERT-In logs in India; DPDP s.16/Rule 15 risk; sales | 1–2 (config) |
| 2 | Encryption at rest (KMS) + TLS; encrypted backups; secrets management | Rule 6(1)(a); SPDI r.8 | 2–3 |
| 3 | RBAC + per-company data isolation + MFA for admins | Rule 6(1)(b) | (in PRD) + 1–2 for MFA |
| 4 | **Access + action audit log** (view, download, share, edit, approve, delete, login); append-only; NTP-synced (NIC/NPL); **retained ≥ 1 year**; exportable | Rule 6(1)(c),(e); Rule 8(3); CERT-In (i),(iv) | 3–4 (PRD has a basic log) |
| 5 | **Consent/authorization register**: per employee and purpose; upload of scanned camp consent; notice version; withdrawal flag that blocks downstream use | s.6, s.6(10); SPDI r.5(1) | 4–6 |
| 6 | **HR-sharing gate**: individual reports invisible to client users unless the employee authorization flag is set; default aggregate-only | §3 | 2–3 |
| 7 | **Disclosure log**: who received which report, through which channel | s.11(1)(b) | 1–2 |
| 8 | **Rights and grievance tracker** (admin-side): log a request, 90-day SLA timer, export an employee's data bundle, correction with reason, erasure with legal hold | s.11–13; Rule 14 | 4–6 |
| 9 | **Retention engine**: configurable periods per company and record type; scheduled purge of DB rows + original + generated PDFs; deletion report; 1-year log hold | s.8(7); Rule 8(3) | 3–4 |
| 10 | Age/DOB check: flag or block under-18 records | s.9 | 0.5–1 |
| 11 | Breach-response support: security alerting, quick "affected employees" query, incident log export, documented runbook | Rule 7; CERT-In (ii) | 2–3 |
| 12 | Report PDF: fixed source-attribution block, privacy contact, disclaimer "not a diagnosis"; no generated signatures | §4.1; Rule 9 | 1 |
| 13 | Data inventory + data-flow diagram + sub-processor list (documents handed to the client for its DPIA and privacy notice) | Rule 6(1)(g); SDF readiness | 1–2 |
| | **Subtotal** | | **about 26–39 pd**, of which about 20–30 are beyond the PRD baseline |

Third-party, pass-through: a **VAPT** by a CERT-In-empanelled auditor before go-live (cost by quote; I did not invent a figure). Optional ISO 27001 support is a large separate item and not recommended for the MVP.

### 7.2 Phase 2 (with employee portal, WhatsApp/email, HR dashboard)
- Employee self-service: view the notice (multilingual), give or withdraw consent digitally (OTP), submit rights requests, nominate. [s.5, 6(4), 11–14]
- **Secure share links** (expiring, single-use or OTP-gated) instead of sending the PDF as an attachment over WhatsApp or email.
  - WhatsApp policy says "Don't use WhatsApp for telemedicine or to send or request any health related information" where regulations require heightened systems [V].
  - WhatsApp requires **opt-in** before messaging [V].
  - Cloud API "local storage" can keep data at rest in a chosen country, but data in use may be processed abroad for up to 60 minutes [V].
  - **A link, not the report itself**, is the safer design. [EST]
- Bulk breach-notification messaging to affected employees. [Rule 7(1)]
- HR/EHS dashboard with small-cell suppression; the individual drill-down obeys the authorization gate.
- Per-company privacy configuration UI.
- Estimate: about 15–25 pd beyond the functional Phase 2 scope. [EST]

### 7.3 Phase 3+ (flag now, price later)
- Full-body and lab reports bring more sensitive data and possibly dependants (children → Rule 10 parental consent).
- Analytics and AI insights trigger a **CDSCO SaMD re-assessment** (§4.3) and possibly SDF-style algorithmic due diligence.
- ABDM HIP/HIU integration (§5).
- A DPIA is advisable before launch.

### 7.4 Items the CLIENT (Nirvana Care) must own, so the vendor does not carry legal liability
1. **Legal role analysis** and contracts with **each corporate client** (fiduciary/joint-fiduciary, HR access policy) and with **Forus and other partners** (permission to digitise and re-brand, attribution, who keeps the clinical record).
2. **Privacy notice and consent text** (DPDP Rule 3 content; SPDI r.4 privacy policy now), languages, and the **camp consent form**. Collect consent at the camp. Lawyer review.
3. **Legal basis for every purpose**, especially HR/EHS individual sharing and any analytics.
4. **Retention periods** per record type.
5. **Grievance Officer** (SPDI: redress within 1 month, now) / **DPDP contact person**; a DPO only if it is notified as an SDF.
6. **Breach notification** to the Data Protection Board (without delay + 72 h) and to employees, plus **CERT-In reporting within 6 h** as a body corporate; a CERT-In point of contact.
7. Information-security policies (SPDI r.8 "documented information security programme"), staff training, admin account hygiene.
8. Approving sub-processors (cloud, OCR, LLM, WhatsApp BSP) and any transfer abroad.
9. Regulatory watch: the exact 13/14 May 2027 commencement date, any MeitY amendments, SDF notification, ABDM decisions.
10. Clinical sign-offs: the report template disclaimer, attribution wording, colour-vision and remarks presentation, and "follow-up" wording reviewed by a qualified optometrist or ophthalmologist.

The vendor's role is to provide the **technical means** and documentation (data inventory, flows, security measures). Its contract should state that it **does not provide legal advice** and is **not responsible for the lawfulness of the client's purposes, notices or consents**. [EST]

---

## 8. Open uncertainties (a lawyer must confirm)
1. The exact DPDP core commencement day (13 or 14 May 2027) and whether MeitY's proposal to shorten it revives. The G.S.R. 843(E) section list is from secondary sources. [S]
2. The fiduciary split between Nirvana Care and the corporate clients, and whether the employer can rely on s.7(i) for any HR access.
3. Whether Nirvana Care or its camps are a "clinical establishment" or "healthcare professional" for the Fourth Schedule children exemption and for state Clinical Establishments Act record rules.
4. The HDMP localization text (not opened) [NF]. Any sector-specific retention rule for optometry screening records [NF].
5. Whether the SPDI Rules lapse exactly when s.44(2) commences (my reading of the schedule; secondary sources disagree on wording).
6. Copyright and contract position on re-using the partner's report content and layout.

---

## Sources

Primary or official (opened):
- DPDP Rules 2025, G.S.R. 846(E), Gazette 13 Nov 2025 (MeitY PDF): https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf [V]
- DPDP Act 2023 (MeitY PDF): https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf [V]
- PIB backgrounder "DPDP Rules, 2025 Notified", 17 Nov 2025: https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf [V]
- SPDI Rules 2011, G.S.R. 313(E) (Gazette copy on PRS): https://prsindia.org/files/bills_acts/bills_parliament/2011/IT_Rules_2011.pdf [V]
- CERT-In Directions under s.70B(6), 28 Apr 2022: https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf [V]
- CDSCO Guidance Document on Medical Device Software, Doc CDSCO/MD/GD/MDSW/01/2026: https://cdsco.gov.in/opencms/export/sites/CDSCO_WEB/Pdf-documents/Guidance-document-on-Medical-Device-Software-under-MDR-2017.pdf [V]
- CDSCO draft guidance on Medical Device Software, 21 Oct 2025: https://cdsco.gov.in/opencms/resources/UploadCDSCOWeb/2018/UploadPublic_NoticesFiles/Draft%20guidance%20document%20on%20Medical%20Device%20Software%2021%2010%202025.pdf [V]
- WhatsApp Business Messaging Policy: https://whatsappbusiness.com/policy/ [V]
- Meta WhatsApp Cloud API local storage: https://developers.facebook.com/docs/whatsapp/cloud-api/overview/local-storage [V]
- IMC (Professional Conduct, Etiquette and Ethics) Regulations 2002, text reproduced by IJME: https://ijme.in/articles/the-indian-medical-council-professional-conduct-etiquette-and-ethics-regulations-2002/?galley=html [S, copy of primary]

Secondary:
- TeamLease RegTech on G.S.R. 843(E) commencement: https://www.teamleaseregtech.com/updates/article/49364/meity-issued-a-notification-regarding-the-commencement-of-the-dpdp-act/ [S]
- Taxmann, commencement dates: https://www.taxmann.com/post/blog/govt-notifies-commencement-dates-for-dpdp-act/ [S]
- S.S. Rana, MeitY plan to shorten timeline (13 Feb 2026): https://ssrana.in/articles/meity-plans-to-cut-short-dpdp-compliance-timeline-and-notify-cross-border-restrictions-for-sdfs/ [S]
- India Briefing, DPDP Removal of Difficulties Order 2026: https://www.india-briefing.com/news/dpdp-removal-of-difficulties-order-2026-consent-data-audit-47274.html/ [S]
- Status of commencement dates as of late 2026 (aggregated): https://www.corpusjurislegal.com/resources/legal-updates/dpdp-rules-notification-2026 and https://lowerplane.com/blog/dpdp-rules-timeline-2026-2027/ [S]
- MeitY 2011 SPDI outsourcing clarification, commentary: https://www.insideprivacy.com/international/indian-government-clarifies-new-privacy-rules-outsourcing-arrangements-exempted/ ; https://www.nishithdesai.com/research-and-articles/hotline/technology-law-analysis/clarification-to-the-indian-data-protection-laws-5023 [S]
- CERT-In FAQs on log location, commentary: https://www.linklaters.com/en/insights/blogs/digilinks/2022/may/india-new-and-onerous-cyber-security-framework-and-breach-reporting-obligations [S]
- Emergo by UL on CDSCO final MDSW guidance: https://www.emergobyul.com/news/india-cdsco-finalizes-guidance-medical-device-software [S]
- ABDM HDMP (official PDF, could not open; timed out): https://abdm.gov.in:8081/uploads/health_management_policy_bac9429a79.pdf [NF]
- ABDM milestones, vendor guides: https://nirmitee.io/blog/abdm-certification-process-sandbox-to-production-guide/ ; https://devforum.abdm.gov.in/t/know-about-milestones/3124 [S]
- NMC 2023 regulations in abeyance: https://legalitysimplified.com/?p=36875 [S]
- NCAHP registration regulations 2026, optometry: https://news.careers360.com/ncahp-new-rules-allied-health-sciences-paramedical-healthcare-courses-council-registration-medical-training-physiotherapy-nmc-ahp [S]
- OSH Code in force 21 Nov 2025 / free annual check-ups (PIB factsheet): https://www.pib.gov.in/FactsheetDetails.aspx?Id=150475 [S, not opened]; OSH Central Rules 2026 summary (PRS): https://prsindia.org/billtrack/the-occupational-safety-health-and-working-conditions-central-rules-2026 [S]
- Copyright Act 1957 ss.17, 19 (official chapter page; certificate error on fetch): https://copyright.gov.in/Copyright_Act_1957/chapter_iv.html [S]
