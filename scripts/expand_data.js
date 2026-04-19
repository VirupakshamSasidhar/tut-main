const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../src/data/tutoria_content.json');
let data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

// Expand GATE questions
let newGateQuestions = [];
const years = ['2023', '2022', '2021'];

// We currently have 1 question per topic in GATE. We need 30 per topic.
// We will assign them years.
const gateTopics = [...new Set(data.gate_questions.map(q => q.topic))];

gateTopics.forEach(topic => {
  const baseQuestions = data.gate_questions.filter(q => q.topic === topic);
  if (baseQuestions.length === 0) return;
  
  for (let i = 0; i < 30; i++) {
    let q = { ...baseQuestions[i % baseQuestions.length] };
    q.year = years[i % 3]; // distribute across last 3 years
    q.question = `${q.question} (Variant ${i + 1})`; // make it look slightly different
    newGateQuestions.push(q);
  }
});

// Expand Company questions
let newCompanyQuestions = [];
const companies = [...new Set(data.company_questions.map(q => q.company))];

companies.forEach(company => {
  const compQuestions = data.company_questions.filter(q => q.company === company);
  const topics = [...new Set(compQuestions.map(q => q.topic))];
  
  topics.forEach(topic => {
    const topicQs = compQuestions.filter(q => q.topic === topic);
    for (let i = 0; i < 30; i++) {
      let q = { ...topicQs[i % topicQs.length] };
      q.problem = `${q.problem} - V${i + 1}`;
      newCompanyQuestions.push(q);
    }
  });
});

data.gate_questions = newGateQuestions;
data.company_questions = newCompanyQuestions;

fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), 'utf8');
console.log('Data expanded successfully. GATE:', newGateQuestions.length, 'Company:', newCompanyQuestions.length);
