# AI_USAGE.md

## AI Tools Used
- ChatGPT
- GitHub Copilot (VS Code)

---

# Purpose of AI Usage

AI tools were used as development assistants for:
- Debugging Prisma and Express setup issues
- Improving API validation logic
- Reviewing edge case handling
- Suggesting cleaner project structure

The overall backend architecture, flow design, API structure, database modeling decisions, and state-management approach were designed manually.

---

# Example Prompts Used

## Prisma & Database
- "Help me fix Prisma relation errors in schema.prisma"
- "How to model user state and conversation history separately?"
- "How to implement module-based question flow in Prisma?"

## Backend APIs
- "How to structure Express routes, controllers, and services cleanly?"
- "How to validate option selection against current question?"
- "How to handle invalid flow transitions defensively?"

## Edge Cases
- "How to handle old deep links in a conversation flow system?"
- "How to reset logical context after checkpoint questions while preserving history?"

## Testing
- "How to test Express APIs using Postman?"
- "How to debug Prisma migration and generate errors?"

---

# What Was Modified From AI Output

- Refactored generated code into route/controller/service layers
- Improved validation logic for option-to-question mapping
- Added defensive handling for invalid nextQuestionId and nextModuleId cases
- Adjusted Prisma relations manually to match project requirements
- Simplified some AI-generated abstractions to keep the codebase easier to understand and maintain
- Improved error responses for invalid states and broken flows

---

# What AI Got Wrong

- Generated incorrect Prisma relation mappings initially
- Suggested outdated Prisma datasource configuration during setup
- Some generated route handlers did not properly validate current question state
- Some responses lacked defensive checks for invalid option transitions

These issues were manually debugged and corrected after testing.

---

# How Correctness Was Verified

The project was verified manually using:

- Postman API testing
- Prisma Studio database inspection
- Multiple user flow simulations
- Invalid option and broken-flow testing
- Module switching scenarios
- Resume/deep-link validation testing

The following behaviors were specifically tested:
- Starting a module
- Answering questions
- Switching modules
- Updating active user state
- Preserving full conversation history
- Handling invalid options
- Handling broken next-question references
- Returning latest valid question for outdated deep links

---

# Notes

AI assistance was used primarily for productivity and debugging support. All major implementation decisions, validation logic, and project-specific behavior handling were manually reviewed and adapted.