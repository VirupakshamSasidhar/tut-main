const fs = require('fs');
const path = require('path');

const gateDictionaries = {
    'Algorithms': ['Merge Sort', 'Quick Sort', 'Insertion Sort', 'Dijkstra', 'Bellman Ford', 'Kruskal', 'Prim', 'DFS', 'BFS', 'Dynamic Programming', 'Greedy Approach', 'Heap Sort', 'Radix Sort'],
    'DS': ['Binary Tree', 'BST', 'AVL Tree', 'Red-Black Tree', 'Hash Table', 'Stack', 'Queue', 'Linked List', 'Doubly Linked List', 'Heap', 'Trie', 'Graph', 'Segment Tree'],
    'OS': ['FIFO', 'LRU', 'Optimal Page Replacement', 'Round Robin', 'SJF', 'Mutex', 'Semaphores', 'Deadlock', 'Paging', 'Segmentation', 'Thrashing', 'Virtual Memory', 'Context Switch'],
    'CN': ['TCP', 'UDP', 'IPv4', 'IPv6', 'BGP', 'OSPF', 'CSMA/CD', 'Token Ring', 'ARP', 'DNS', 'HTTP', 'FTP', 'Sliding Window', 'Congestion Control'],
    'DBMS': ['1NF', '2NF', '3NF', 'BCNF', 'ACID properties', 'B+ Trees', 'Two Phase Locking', 'Serializable Schedule', 'SQL Joins', 'Indexing', 'Transactions', 'Normalization'],
    'TOC': ['Regular Grammar', 'Context Free Grammar', 'Turing Machine', 'Push Down Automaton', 'DFA', 'NFA', 'Pumping Lemma', 'Decidability', 'Chomsky Hierarchy', 'Halting Problem'],
    'Compiler': ['Lexical Analysis', 'Syntax Analysis', 'Semantic Analysis', 'LL(1)', 'LR(0)', 'SLR(1)', 'LALR(1)', 'Abstract Syntax Tree', 'Code Optimization', 'Intermediate Code'],
    'Digital Logic': ['Multiplexer', 'Decoder', 'Encoder', 'Flip-Flop', 'K-Map', 'Boolean Algebra', 'Counters', 'Registers', 'Logic Gates', 'Combinational Circuit', 'Sequential Circuit'],
    'COA': ['Pipelining', 'Cache Memory', 'Virtual Memory', 'Addressing Modes', 'DMA', 'Interrupts', 'ALU', 'Instruction Cycle', 'Microprogramming', 'RISC/CISC']
};

const gateTemplates = [
    {
        q: "What is the primary characteristic that distinguishes {concept} from other fundamental models?",
        a: "It fundamentally relies on the mechanisms of {concept}.",
        w: ["It operates identically to {wrong}.", "It is a deprecated form of {wrong}.", "It strictly requires {wrong} to function."]
    },
    {
        q: "Which of the following is considered a direct application or result of {concept}?",
        a: "Solving problems directly optimized by {concept}.",
        w: ["Resolving issues related to {wrong}.", "Managing the overhead of {wrong}.", "Compiling constraints for {wrong}."]
    },
    {
        q: "In worst-case scenarios, what phenomenon is most commonly associated with {concept}?",
        a: "A theoretical boundary limitation specific to {concept}.",
        w: ["The complete dependency on {wrong}.", "An infinite loop resolving to {wrong}.", "Memory leakage associated with {wrong}."]
    },
    {
        q: "Which technique is most effective to resolve latency issues involving {concept}?",
        a: "Applying standard optimizations native to {concept}.",
        w: ["Delegating the processing entirely to {wrong}.", "Using standard {wrong} wrappers.", "Scaling up the hardware for {wrong} routines."]
    },
    {
        q: "Consider a highly complex system. What is the fundamental role of {concept} here?",
        a: "To streamline the primary objectives of {concept}.",
        w: ["To replace the standard {wrong} implementation.", "To offload processing onto {wrong}.", "To simulate {wrong} dynamically."]
    }
];

const companyTopics = {
    'Arrays': ['Subarray', 'Permutation', 'Prefix Sum', 'Two Pointers', 'Sliding Window', 'Matrix', 'Vector'],
    'Strings': ['Substring', 'Palindrome', 'Anagram', 'Pattern Matching', 'KMP', 'Rabin Karp'],
    'Trees': ['Path Sum', 'LCA', 'Traversal', 'Height', 'Diameter', 'BST properties'],
    'Graphs': ['Shortest Path', 'Connected Components', 'Topological Sort', 'Cycle Detection'],
    'Dynamic Programming': ['Knapsack', 'LCS', 'LIS', 'Matrix Chain Multiplication', 'Subset Sum'],
    'System Design': ['Load Balancer', 'Cache', 'Database Sharding', 'Message Queue', 'Microservices']
};

const companyTemplates = [
    "Find the maximum {concept} within a given data structure efficiently.",
    "Given an input, determine if there exists a valid {concept}.",
    "Compute the minimum number of operations to achieve a valid {concept}.",
    "Design an algorithm to find the optimal {concept} given constraints.",
    "Implement a routine that calculates the {concept} spanning multiple inputs."
];

function getRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(array) {
    let currentIndex = array.length,  randomIndex;
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

function generateGateQuestions() {
    let questions = [];
    const subjects = Object.keys(gateDictionaries);
    const years = ['2023', '2022', '2021'];

    subjects.forEach(subject => {
        years.forEach(year => {
            const concepts = gateDictionaries[subject];
            for (let i = 0; i < 26; i++) { 
                const concept = getRandom(concepts);
                const others = concepts.filter(c => c !== concept);
                
                const template = getRandom(gateTemplates);
                const questionText = template.q.replace(/{concept}/g, concept) + ` (Q${i+1}-${year})`;
                
                const correctAnswer = template.a.replace(/{concept}/g, concept);
                
                let wrong1 = getRandom(others) || "Generic O(N)";
                let wrong2 = getRandom(others) || "Generic O(log N)";
                while(wrong1 === wrong2 && others.length > 2) wrong2 = getRandom(others);
                let wrong3 = getRandom(others) || "Generic Constant Time";
                
                const wOptions = template.w.map((wStr, idx) => {
                    if(idx===0) return wStr.replace(/{wrong}/g, wrong1);
                    if(idx===1) return wStr.replace(/{wrong}/g, wrong2);
                    return wStr.replace(/{wrong}/g, wrong3);
                });

                const allOptions = [correctAnswer, ...wOptions];
                const shuffledOptions = shuffle([...allOptions]);

                questions.push({
                    question: questionText,
                    options: shuffledOptions,
                    answer: correctAnswer,
                    short_explanation: `The theoretical boundary and primary application of ${concept} is uniquely distinguished from other properties like those of ${wrong1}.`,
                    topic: subject,
                    difficulty: getRandom(["Medium", "Hard", "Easy"]),
                    year: year
                });
            }
        });
    });
    return questions;
}

function generateCompanyQuestions() {
    let questions = [];
    const companies = ['Google', 'Amazon', 'TCS', 'Wipro', 'Infosys'];
    const topicsList = Object.keys(companyTopics);

    companies.forEach(company => {
        topicsList.forEach(topic => {
            const concepts = companyTopics[topic];
            for (let i = 0; i < 26; i++) {
                const concept = getRandom(concepts);
                const template = getRandom(companyTemplates);
                const problemText = template.replace('{concept}', concept);
                
                questions.push({
                    company: company,
                    problem: `${problemText} [#${i+1}]`,
                    input_output: `Input: Array/Object | Output: Optimal ${concept}`,
                    constraints: "1 <= N <= 10^5",
                    sample_io: "Input: Default | Output: Valid",
                    approach: `Utilize an O(N) or O(N log N) technique focusing on ${concept}. Address edge cases for zero or max integers.`,
                    code: `def solve_${topic.toLowerCase().replace(/ /g,'_')}(data):\n    # implement core logic for ${concept}\n    return True`,
                    difficulty: getRandom(["Medium", "Hard", "Easy"]),
                    topic: topic
                });
            }
        });
    });
    return questions;
}

const finalData = {
    gate_questions: generateGateQuestions(),
    company_questions: generateCompanyQuestions()
};

const dataPath = path.join(__dirname, '../src/data/tutoria_content.json');
fs.writeFileSync(dataPath, JSON.stringify(finalData, null, 2), 'utf8');

console.log('Script completed. Generated beautifully randomized arrays with dynamic options.');
console.log(`GATE Questions: ${finalData.gate_questions.length}`);
console.log(`Company Questions: ${finalData.company_questions.length}`);
