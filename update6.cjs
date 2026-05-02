const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const fuzzyStr = `
  const fuzzyMatch = (pattern, str) => {
    pattern = '.*' + pattern.toLowerCase().split('').join('.*') + '.*';
    const re = new RegExp(pattern);
    return re.test(str.toLowerCase());
  };
`;

code = code.replace(
/  const filteredAndSortedLeads = leads\n    \.filter\(lead => filterStr === '' \|\| lead\.name\.toLowerCase\(\)\.includes\(filterStr\.toLowerCase\(\)\) \|\| lead\.phone\.includes\(filterStr\)\)/,
`  const fuzzyMatch = (pattern: string, str: string) => {
    pattern = '.*' + pattern.toLowerCase().split('').join('.*') + '.*';
    const re = new RegExp(pattern);
    return re.test(str.toLowerCase());
  };

  const filteredAndSortedLeads = leads
    .filter(lead => filterStr === '' || fuzzyMatch(filterStr, lead.name) || fuzzyMatch(filterStr, lead.phone))`
);

fs.writeFileSync('src/App.tsx', code);
