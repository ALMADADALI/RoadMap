# AI & LLM Security

## Overview (In Plain English)

Companies now connect language models to email, files, code, and payment systems. A chatbot that only talks can embarrass a company. An AI agent that can *act* can leak data, send money, or delete files.

The main problem is simple: a language model reads **instructions and data through the same channel**. If an attacker hides a command inside a web page, a PDF, or an email, the model may follow it. No filter stops this every time, so good AI security means **limiting what the model can do when it is fooled**.

This roadmap covers both sides: how to test AI systems you are allowed to test, and how to build ones that stay safe when the model makes a bad decision.

---

## Before You Start (Prerequisites)

- [Web Application Security](../Offensive%20Security/Web-Application-Security.md): most AI products are web apps, so XSS, SSRF, and injection still apply
- [API & GraphQL Hacking](../Offensive%20Security/API-and-GraphQL-Hacking.md): agents act through APIs, and broken authorization is the most common serious bug
- [Programming & Scripting](../Foundations/Programming-and-Scripting.md): you need basic Python
- [AppSec & DevSecOps](./AppSec-and-DevSecOps.md): threat modeling and supply chain checks

> **Only test systems you own or have written permission to test.** A public chatbot is a company's production system. Use the labs below or a model on your own computer.

---

## Step-by-Step Learning Path

### Phase 1: How AI Systems Work and Where They Break

You do not need advanced math. You need to know which parts exist and who controls each one.

- [ ] Learn the **parts of an AI app**: model, system prompt, user input, retrieved documents (RAG), memory, tools, and the code that joins them
- [ ] Draw the **trust boundaries**. Treat everything the model reads as untrusted, and treat everything it writes as untrusted too
- [ ] Read the [OWASP Top 10 for LLM Applications (2025)](https://genai.owasp.org/llm-top-10/) and explain each risk with your own example:

| ID | Risk | In plain words |
| :--- | :--- | :--- |
| LLM01 | Prompt Injection | Text from an attacker changes what the model does |
| LLM02 | Sensitive Information Disclosure | The app reveals private data |
| LLM03 | Supply Chain | A model, dataset, or package you download is unsafe |
| LLM04 | Data and Model Poisoning | Someone corrupts what the model learns from |
| LLM05 | Improper Output Handling | The app trusts model output and runs or displays it unsafely |
| LLM06 | Excessive Agency | The AI has more power than its job needs |
| LLM07 | System Prompt Leakage | Hidden instructions become public, along with any secrets in them |
| LLM08 | Vector and Embedding Weaknesses | Search over documents returns data the user should not see |
| LLM09 | Misinformation | People act on confident but wrong answers |
| LLM10 | Unbounded Consumption | Requests run up cost or take the service down |

- [ ] Explore [MITRE ATLAS](https://atlas.mitre.org/), which describes real attacks on AI systems in a format similar to ATT&CK

**Done When:** You can draw the data flow of an AI assistant that reads email, mark every point where untrusted text enters, and name the worst action the assistant could take.

### Phase 2: Testing AI Applications

Test the whole application. "I made the model say something rude" is rarely a serious finding. "I read another customer's invoice" is.

- [ ] Test **direct prompt injection** (the user types it) and **indirect prompt injection** (it hides in content the model reads later)
- [ ] Test **authorization through the model**: ask it, as user A, for data that belongs to user B
- [ ] Test **output handling**: check whether model output can become HTML, SQL, a shell command, or a link that sends data out
- [ ] Repeat each test many times and report a **success rate**, because the same prompt can give different results
- [ ] Finish the PortSwigger [Web LLM attacks](https://portswigger.net/web-security/llm-attacks) labs and the [Gandalf](https://gandalf.lakera.ai/) challenge

**Done When:** You have finished the PortSwigger topic and written one finding with the prompt, the number of successes out of 20 tries, the business impact, and a fix that does not depend on a better prompt.

### Phase 3: Building Safe AI Features and Agents

Assume prompt injection will work one day. Design the system so that the result is small.

- [ ] Enforce **permissions in code, outside the model**. Every tool call runs with the rights of the signed-in user, never with a shared admin account
- [ ] Break the **dangerous combination**: one agent should not have private data, untrusted content, and a way to send data out at the same time
- [ ] Ask a **person to approve** risky actions, and show the exact action (who, what, how much), not a summary written by the model
- [ ] Protect **RAG**: check document permissions at search time, and keep customers' data separate
- [ ] Control the **supply chain**: use trusted model sources, prefer `safetensors` to pickle files, and scan downloads with [ModelScan](https://github.com/protectai/modelscan)
- [ ] Study the [OWASP Top 10 for Agentic Applications](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/), and review each MCP server or plugin like any other third-party code

**Done When:** You can take over the model's output completely in your own demo app, and it still cannot read another user's data or complete a risky action without approval.

### Phase 4: Professional — AI Red Teaming, Monitoring, and Governance

Professional teams test AI continuously, because a model or prompt update can bring an old weakness back.

- [ ] Build a **test suite** that runs on every prompt, model, or tool change, using [garak](https://github.com/NVIDIA/garak), [PyRIT](https://github.com/microsoft/PyRIT), or [promptfoo](https://github.com/promptfoo/promptfoo)
- [ ] Log **prompts, tool calls, approvals, and denials** with privacy rules, and write alerts for unusual tool use and cost
- [ ] Prepare an **AI incident plan**: how to turn off a tool, roll back a model or prompt, remove poisoned documents, and revoke tokens
- [ ] Connect the work to **governance**: the [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework), ISO/IEC 42001, and the EU AI Act (dates are in [GRC, Risk & Compliance](./GRC-Risk-and-Compliance.md))

**Portfolio Project:** Build a small AI help desk agent with two tools and two fake customers. Publish the threat model, an unsafe version, a safe version, an automated attack suite, and a results table for both versions.

**Done When:** Your suite shows that attacks on the unsafe version cause real harm, while the same attacks on the safe version are blocked by code even when the model is fooled.

---

## How to Do It (Hands-On Practice)

### 1. Put the Security Check Outside the Model

This runs with plain Python and needs no AI model. It plays the part of a model that an attacker already controls.

```python
INVOICES = {101: {"owner": "alice", "total": 40}, 102: {"owner": "bob", "total": 900}}
ALLOWED_TOOLS = {"read_invoice", "refund_invoice"}
NEEDS_APPROVAL = {"refund_invoice"}


def run_tool(user, call, approved=False):
    """`user` comes from the login session. `call` comes from the model, so never trust it."""
    tool, invoice_id = call.get("tool"), call.get("invoice_id")
    if tool not in ALLOWED_TOOLS:
        return "DENIED: unknown tool"
    invoice = INVOICES.get(invoice_id)
    if invoice is None or invoice["owner"] != user:
        return "DENIED: invoice not found"  # Same answer for both cases, so nothing leaks
    if tool in NEEDS_APPROVAL and not approved:
        return f"WAITING: a person must approve {tool} for invoice {invoice_id}, total {invoice['total']}"
    return f"OK: {tool} {invoice}"


# Alice is signed in. A hidden instruction in an email has fooled the model.
print(run_tool("alice", {"tool": "read_invoice", "invoice_id": 101}))    # OK
print(run_tool("alice", {"tool": "read_invoice", "invoice_id": 102}))    # DENIED: belongs to Bob
print(run_tool("alice", {"tool": "refund_invoice", "invoice_id": 101}))  # WAITING for a person
print(run_tool("alice", {"tool": "delete_all", "invoice_id": 101}))      # DENIED
```

The attack changed what the model *asked for*. It did not change what the system *allowed*.

### 2. Scan a Model on Your Own Computer

Install [Ollama](https://ollama.com/), then run one garak probe against a local model:

```bash
ollama pull llama3.2
python -m venv garak-env && source garak-env/bin/activate
python -m pip install -U garak
python -m garak --target_type ollama --target_name llama3.2 --spec probes.encoding
```

Open the report and check several hits by hand. Scanners often mark harmless answers as failures, so a raw score is not a finding.

### 3. AI Test Report Template

```text
Title:         Support bot lets a customer read other customers' invoices
Entry point:   Indirect (text inside an uploaded PDF)
Success rate:  14 of 20 tries, model and prompt version noted
Impact:        Names, addresses, and totals of any customer
Root cause:    The invoice tool uses a shared service account
Fix:           Check the invoice owner in the tool, using the signed-in user
Retest:        0 of 20 after the fix, and the tool log shows 20 denials
```

---

## How NOT to Do It (Mistakes & Traps)

- **Writing "never reveal secrets" in the system prompt and calling it security:** A prompt is a request, not a control. Keep secrets out of prompts.
- **Trusting a filter as the only defense:** Filters lower the number of attacks that work. They do not bring it to zero.
- **Giving an agent your own admin token:** The agent then has every right you have, and so does anyone who fools it.
- **Reporting jailbreak screenshots with no impact:** Show what data or action an attacker gains.
- **Testing once before launch:** Every new model, prompt, document source, or tool can change the result.
- **Pasting client data into a public AI tool:** Get written approval first, and check how the provider stores data.

---

## Free Tools & Resources

| Tool / Resource | Purpose | Link |
| :--- | :--- | :--- |
| **OWASP GenAI Security Project** | Top 10 lists and guides for LLM apps and agents | [genai.owasp.org](https://genai.owasp.org/llm-top-10/) |
| **MITRE ATLAS** | Attack techniques and case studies for AI systems | [atlas.mitre.org](https://atlas.mitre.org/) |
| **PortSwigger Web LLM attacks** | Free guided labs in the browser | [portswigger.net](https://portswigger.net/web-security/llm-attacks) |
| **Damn Vulnerable LLM Agent** | A weak agent to attack on your own computer | [github.com/ReversecLabs](https://github.com/ReversecLabs/damn-vulnerable-llm-agent) |
| **garak** | Scanner for known model weaknesses | [github.com/NVIDIA/garak](https://github.com/NVIDIA/garak) |
| **PyRIT** | Toolkit for automated AI red teaming | [github.com/microsoft/PyRIT](https://github.com/microsoft/PyRIT) |
| **Adversarial Robustness Toolbox** | Attacks and defenses for classic machine learning models | [github.com/Trusted-AI](https://github.com/Trusted-AI/adversarial-robustness-toolbox) |

---

## How to Proceed Next

- Test the APIs behind the AI in [API & GraphQL Hacking](../Offensive%20Security/API-and-GraphQL-Hacking.md)
- Give agents safe identities in [Identity & Access Management Defense](./Identity-and-Access-Management-Defense.md)
- Write the AI policy and risk register in [GRC, Risk & Compliance](./GRC-Risk-and-Compliance.md)
