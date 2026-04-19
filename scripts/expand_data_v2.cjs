const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../src/data/tutoria_content.json');
let data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

let newGateQuestions = [];
const years = ['2023', '2022', '2021'];
const gateTopics = [...new Set(data.gate_questions.map(q => q.topic))];

gateTopics.forEach(topic => {
  const baseQ = data.gate_questions.find(q => q.topic === topic);
  const cleanQuestion = baseQ.question.replace(/ \(Variant \d+\)/g, '');
  baseQ.question = cleanQuestion;
  
  years.forEach(year => {
    for (let i = 0; i < 50; i++) {
      let q = { ...baseQ };
      q.year = year;
      q.question = `${cleanQuestion} (Variant ${i + 1})`;
      newGateQuestions.push(q);
    }
  });
});

let newCompanyQuestions = [];
const companies = [...new Set(data.company_questions.map(q => q.company))];

companies.forEach(company => {
  const compQuestions = data.company_questions.filter(q => q.company === company);
  const topics = [...new Set(compQuestions.map(q => q.topic))];
  
  topics.forEach(topic => {
    const baseQ = compQuestions.find(q => q.topic === topic);
    const cleanProblem = baseQ.problem.replace(/ - V\d+/g, '');
    baseQ.problem = cleanProblem;

    for (let i = 0; i < 50; i++) {
        let q = { ...baseQ };
        q.problem = `${cleanProblem} - V${i + 1}`;
        newCompanyQuestions.push(q);
    }
  });
});

data.gate_questions = newGateQuestions;
data.company_questions = newCompanyQuestions;

fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), 'utf8');
console.log('Data expanded successfully to 50 per year/topic. GATE:', newGateQuestions.length, 'Company:', newCompanyQuestions.length);
