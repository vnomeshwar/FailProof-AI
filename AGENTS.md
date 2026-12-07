# FailProof AI — Agent Instructions

## Project Overview

FailProof AI is an open-source AI-powered software bug
reproduction, investigation, and regression prevention tool.

Its goal is to transform natural-language bug reports into
verified, reproducible, automated regression tests.

## Project Objectives

- Understand real-world software bug reports.
- Reproduce bugs using browser automation.
- Collect execution evidence.
- Investigate potential root causes.
- Validate proposed fixes.
- Generate reusable regression tests.
- Prevent recurring bugs through CI/CD.

## Development Principles

- Keep the architecture simple and modular.
- Prefer maintainable and readable code.
- Explain complex implementation decisions.
- Avoid unnecessary dependencies.
- Follow Python coding best practices.
- Do not implement features outside the approved scope.

## Agent Working Rules

- Understand the task before making changes.
- Inspect relevant files before editing.
- Explain the proposed approach.
- Make small, focused changes.
- Ask for approval before major architectural changes.
- Never modify unrelated files.
- Never commit or push changes without approval.
- Do not proceed to the next lifecycle stage without approval.

## Testing and Quality

- Write tests for critical functionality.
- Run relevant tests after implementation.
- Report actual test results.
- Never fabricate benchmark results.
- Clearly distinguish verified findings from assumptions.
- Document known limitations and unresolved issues.

## Security and Privacy

- Never expose API keys, passwords, or credentials.
- Never commit secrets to Git.
- Execute untrusted code only in isolated environments.
- Avoid destructive commands without explicit approval.
- Protect sensitive information in execution traces.

## Competition Requirements

- Maintain meaningful Git commit history.
- Document all eight official lifecycle stages.
- Maintain a Codex Evidence Pack.
- Record actual models and reasoning efforts used.
- Explain why each model and reasoning effort was selected.
- Record important prompts, decisions, failures, and corrections.
- Verify all generated outputs.
- Produce a runnable release.

## Communication

The project owner is learning software engineering.

Explain technical concepts in beginner-friendly language.
Provide step-by-step guidance and explain why each major
action is necessary.