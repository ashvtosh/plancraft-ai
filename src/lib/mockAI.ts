import { AIPlan } from "@/types";

export const getMockAIPlan = (prompt: string): Promise<AIPlan> => {
  console.log(`Generating plan for prompt: "${prompt}"`);

  // Simple keyword matching to return different mock plans
  const lowerCasePrompt = prompt.toLowerCase();
  
  let mockPlan: AIPlan;

  if (lowerCasePrompt.includes("login form")) {
    mockPlan = {
      id: `plan_${Date.now()}`,
      title: "Create a React Login Form Component",
      steps: [
        {
          id: 1,
          title: "Create Component File",
          description: "Create a new file for the login component.",
          type: "file_creation",
          details: {
            filePath: "src/components/LoginForm.tsx",
          },
          isCompleted: false,
        },
        {
          id: 2,
          title: "Scaffold Component",
          description: "Add basic React component boilerplate.",
          type: "code_block",
          details: {
            filePath: "src/components/LoginForm.tsx",
            code: `import React, { useState } from 'react';\n\nconst LoginForm = () => {\n  return (\n    <form>\n      <h2>Login</h2>\n    </form>\n  );\n};\n\nexport default LoginForm;`
          },
          isCompleted: false,
        },
        {
          id: 3,
          title: "Add State for Inputs",
          description: "Use the `useState` hook to manage email and password.",
          type: "code_block",
          details: {
            filePath: "src/components/LoginForm.tsx",
            code: `  const [email, setEmail] = useState('');\n  const [password, setPassword] = useState('');`
          },
          isCompleted: false,
        },
        {
          id: 4,
          title: "Add Input Fields",
          description: "Add JSX for email and password input fields and labels.",
          type: "code_block",
          details: {
            filePath: "src/components/LoginForm.tsx",
            code: `      <div>\n        <label htmlFor="email">Email</label>\n        <input \n          type="email" \n          id="email" \n          value={email}\n          onChange={(e) => setEmail(e.target.value)} \n        />\n      </div>\n      <div>\n        <label htmlFor="password">Password</label>\n        <input \n          type="password" \n          id="password" \n          value={password}\n          onChange={(e) => setPassword(e.target.value)} \n        />\n      </div>`
          },
          isCompleted: false,
        },
        {
          id: 5,
          title: "Add Submit Button",
          description: "Add a button to submit the form.",
          type: "code_block",
          details: {
            filePath: "src/components/LoginForm.tsx",
            code: `      <button type="submit">Log In</button>`
          },
          isCompleted: false,
        }
      ]
    };
  } else {
    // Default plan for any other prompt
    mockPlan = {
      id: `plan_${Date.now()}`,
      title: "Generic Project Setup Plan",
      steps: [
        {
          id: 1,
          title: "Initialize Project Directory",
          description: "Create a new directory and navigate into it.",
          type: "command",
          details: {
            command: "mkdir new-project && cd new-project"
          },
          isCompleted: false,
        },
        {
          id: 2,
          title: "Initialize Git",
          description: "Set up a new git repository.",
          type: "command",
          details: {
            command: "git init"
          },
          isCompleted: false,
        },
      ]
    };
  }


  return new Promise(resolve => {
    // Simulate network delay
    setTimeout(() => {
      resolve(mockPlan);
    }, 1500);
  });
};