const fs = require('fs');
const { execSync } = require('child_process');

const controllerPath = './src/controllers/note.controller.js';
const routesPath = './src/routes/note.routes.js';

const controllerContent = fs.readFileSync(controllerPath, 'utf8');
const routesContent = fs.readFileSync(routesPath, 'utf8');

const functions = [
  "createNote", "createBulkNotes", "getAllNotes", "getNoteById", "replaceNote", 
  "updateNote", "deleteNote", "deleteBulkNotes", "getNotesByCategory", 
  "getNotesByStatus", "getNoteSummary", "filterNotes", "getPinnedNotes", 
  "filterByCategory", "filterByDateRange", "paginateNotes", "paginateByCategory", 
  "sortNotes", "sortPinnedNotes"
];

const commitMessages = {
  "createNote": "feat: add create note endpoint (POST /api/notes)",
  "createBulkNotes": "feat: add create bulk notes endpoint (POST /api/notes/bulk)",
  "getAllNotes": "feat: add get all notes endpoint (GET /api/notes)",
  "getNoteById": "feat: add get note by id endpoint (GET /api/notes/:id)",
  "replaceNote": "feat: add full replace note endpoint (PUT /api/notes/:id)",
  "updateNote": "feat: add partial update note endpoint (PATCH /api/notes/:id)",
  "deleteNote": "feat: add delete note endpoint (DELETE /api/notes/:id)",
  "deleteBulkNotes": "feat: add delete bulk notes endpoint (DELETE /api/notes/bulk)",
  "getNotesByCategory": "feat: add get notes by category endpoint (GET /api/notes/category/:category)",
  "getNotesByStatus": "feat: add get notes by status endpoint (GET /api/notes/status/:isPinned)",
  "getNoteSummary": "feat: add get note summary endpoint (GET /api/notes/:id/summary)",
  "filterNotes": "feat: add filter notes endpoint (GET /api/notes/filter)",
  "getPinnedNotes": "feat: add filter pinned notes endpoint (GET /api/notes/filter/pinned)",
  "filterByCategory": "feat: add filter by category endpoint (GET /api/notes/filter/category)",
  "filterByDateRange": "feat: add filter by date range endpoint (GET /api/notes/filter/date-range)",
  "paginateNotes": "feat: add pagination for all notes endpoint (GET /api/notes/paginate)",
  "paginateByCategory": "feat: add pagination by category endpoint (GET /api/notes/paginate/category/:category)",
  "sortNotes": "feat: add sort notes endpoint (GET /api/notes/sort)",
  "sortPinnedNotes": "feat: add sort pinned notes endpoint (GET /api/notes/sort/pinned)"
};

// Start by writing empty files and committing initial setup
const baseController = `const mongoose = require("mongoose");
const Note = require("../models/note.model");

const allowedCategories = ["work", "personal", "study"];
const allowedSortFields = ["title", "createdAt", "updatedAt", "category"];

module.exports = {};
`;

const baseRoutes = `const express = require("express");

const {} = require("../controllers/note.controller");

const router = express.Router();

module.exports = router;
`;

fs.writeFileSync(controllerPath, baseController);
fs.writeFileSync(routesPath, baseRoutes);

execSync('git add . && git commit -m "chore: initial project setup"', { stdio: 'inherit' });

let currentControllerExports = [];

functions.forEach(fn => {
  // Extract function from original controllerContent
  const parts = controllerContent.split(/^const /m);
  const matchedPart = parts.find(p => p.startsWith(fn + " ="));
  if (!matchedPart) {
    console.log("Could not find function " + fn);
    return;
  }
  const fnCode = "const " + matchedPart.trim() + "\n";

  // Insert fnCode before module.exports
  let currentController = fs.readFileSync(controllerPath, 'utf8');
  currentController = currentController.replace(/module\.exports = \{[\s\S]*?\};/, fnCode + '\nmodule.exports = {};');
  
  // Also add to exports
  currentControllerExports.push(fn);
  const exportsStr = `module.exports = {\n  ${currentControllerExports.join(',\n  ')}\n};`;
  currentController = currentController.replace(/module\.exports = \{\};/, exportsStr);
  
  fs.writeFileSync(controllerPath, currentController);

  // Update routes
  // Extract route from original routesContent
  // The route matches like \nrouter.post("/", createNote);\n or similar. 
  // Let's just find lines containing the function name.
  const routeLines = routesContent.split('\n');
  const routeMatch = routeLines.find(line => line.includes(', ' + fn + ')') || line.includes(' ' + fn + ')'));
  
  if (routeMatch) {
    let currentRoutes = fs.readFileSync(routesPath, 'utf8');
    
    // Add import
    const importsStr = `const {\n  ${currentControllerExports.join(',\n  ')}\n} = require("../controllers/note.controller");`;
    currentRoutes = currentRoutes.replace(/const \{[\s\S]*?\} = require\("\.\.\/controllers\/note\.controller"\);/, importsStr);
    if (!currentRoutes.includes('require("../controllers/note.controller")')) {
      currentRoutes = currentRoutes.replace('const {} = require("../controllers/note.controller");', importsStr);
    }
    
    // Add route line before module.exports = router;
    currentRoutes = currentRoutes.replace('module.exports = router;', routeMatch.trim() + '\n\nmodule.exports = router;');
    fs.writeFileSync(routesPath, currentRoutes);
  }

  // Commit
  const commitMsg = commitMessages[fn];
  execSync(`git add . && git commit -m "${commitMsg}"`, { stdio: 'inherit' });
});

console.log("Done building commits.");
