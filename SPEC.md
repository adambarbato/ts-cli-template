# Template Spec

This Bun-based Typescript project is meant to ...

This is meant to be a relatively simple app for a narrow set of cases. Don't complicate and don't add unecessary options that aren't listed. I'll explicitly ask for them later if I want them.

## Steps
1. Takes in arguments
2. ????
3. Profit

## Technolgies
1. Yargs for cli parsing
2. ...

# Documentation
1. Include both cli and library examples in the README
2. Include an example typescript file that shows how to import and use the library in example/example.ts
3. Include jsdoc strings for all exported libraries
4. Keep the README simple and concise
5. Do not overuse emojis - keep them very minimal if using them at all

# NPM Publishing
1. Publishable to npm via the GitHub Acitons workflows in .github/workflows
  - It should expose a type file
2. Should expose both a cli (with args parsing via yargs) and a barrel-exported library to use the functions from another typescript project
3. GitHub repo is: https://github.com/username/project_name

# Testing
This is meant to be a relatively light app, so it does not require automated tests - manual tests will be fine.
