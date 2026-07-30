const mathEngine = {
    
    // Generate a number with a specific amount of digits
    getRandomInt(digits) {
        if (digits === 1) return Math.floor(Math.random() * 9) + 1; // 1-9
        const min = Math.pow(10, digits - 1);
        const max = Math.pow(10, digits) - 1;
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    generateProblem(state) {
        if (!state.usedQuestions) state.usedQuestions = [];
        let problem;
        let attempts = 0;
        
        do {
            if (state.mode === 'basic') {
                problem = this.generateBasic(state.config);
            } else if (state.mode === 'tables') {
                problem = this.generateTable(state.config);
            } else if (state.mode === 'combined') {
                problem = this.generateCombined(state.config);
            } else if (state.mode === 'fast') {
                problem = this.generateFast(state.fastGamePhase);
            }
            attempts++;
        } while (state.usedQuestions.includes(problem.question) && attempts < 50);

        state.usedQuestions.push(problem.question);
        return problem;
    },

    generateBasic(config) {
        // Pick a random operation from the enabled ones
        const ops = Object.keys(config);
        const op = ops[Math.floor(Math.random() * ops.length)];
        
        let question = '';
        let answer = 0;

        if (op === 'add') {
            const conf = config.add;
            let numbers = [];
            for(let i=0; i<conf.count; i++) numbers.push(this.getRandomInt(conf.digits));
            question = numbers.join(' + ');
            answer = numbers.reduce((a, b) => a + b, 0);
        } 
        else if (op === 'sub') {
            const conf = config.sub;
            let n1 = this.getRandomInt(conf.digits1);
            let n2 = this.getRandomInt(conf.digits2);
            // Ensure positive result for kids
            if (n1 < n2) [n1, n2] = [n2, n1];
            question = `${n1} - ${n2}`;
            answer = n1 - n2;
        }
        else if (op === 'mul') {
            const conf = config.mul;
            let n1 = this.getRandomInt(conf.digits1);
            let n2 = this.getRandomInt(conf.digits2);
            question = `${n1} × ${n2}`;
            answer = n1 * n2;
        }
        else if (op === 'div') {
            const conf = config.div;
            let divisor = this.getRandomInt(conf.divisorDigits);
            let dividend = this.getRandomInt(conf.dividendDigits);
            
            if (conf.exact) {
                // Ensure exact division
                dividend = divisor * this.getRandomInt(Math.max(1, conf.dividendDigits - conf.divisorDigits));
            } else {
                // Ensure it's not exact by chance
                if (dividend % divisor === 0) dividend += 1;
            }
            
            question = `${dividend} ÷ ${divisor}`;
            
            if (conf.exact) {
                answer = dividend / divisor;
            } else {
                // For inexact, ask for the quotient (or remainder, let's stick to quotient integer for simplicity)
                answer = Math.floor(dividend / divisor);
                question += ' (Cociente)';
            }
        }

        return this.formatResult(question, answer);
    },

    generateTable(config) {
        // config.tables is an array of selected tables e.g. [2, 5, 9]
        const table = config.tables[Math.floor(Math.random() * config.tables.length)];
        const multiplier = Math.floor(Math.random() * 11); // 0 to 10
        
        const question = `${table} × ${multiplier}`;
        const answer = table * multiplier;
        
        return this.formatResult(question, answer);
    },

    generateCombined(config) {
        // config.ops = ['+', '-', '*', '/']
        // config.count = 3 to 6
        // config.useBrackets = bool

        let count = config.count;
        let numbers = [];
        let operators = [];

        // Generate numbers (1 to 10 for simplicity in combined)
        for(let i=0; i<count; i++) numbers.push(Math.floor(Math.random() * 10) + 1);
        for(let i=0; i<count-1; i++) operators.push(config.ops[Math.floor(Math.random() * config.ops.length)]);

        // Building expression
        let expr = '';
        if (config.useBrackets && count >= 3) {
            // Simple bracket wrapping for the first two numbers
            expr = `(${numbers[0]} ${operators[0]} ${numbers[1]})`;
            for(let i=2; i<count; i++) {
                expr += ` ${operators[i-1]} ${numbers[i]}`;
            }
        } else {
            expr = `${numbers[0]}`;
            for(let i=1; i<count; i++) {
                expr += ` ${operators[i-1]} ${numbers[i]}`;
            }
        }

        // Evaluate safely
        // To avoid fractional results in division for kids, let's hack: 
        // We evaluate and if it's not integer or < 0, we re-generate
        let answer = null;
        try {
            // Using Function as safe eval for simple math
            let val = new Function('return ' + expr)();
            if (Number.isInteger(val) && val >= 0) {
                answer = val;
            } else {
                return this.generateCombined(config); // Retry
            }
        } catch(e) {
            return this.generateCombined(config);
        }

        // format output
        let question = expr.replace(/\*/g, '×').replace(/\//g, '÷');
        return this.formatResult(question, answer);
    },

    generateFast(phase) {
        let opChoices = [];
        if (phase === 1) opChoices = ['add', 'sub'];
        else if (phase === 2) opChoices = ['add', 'sub', 'mul'];
        else if (phase === 3) opChoices = ['add', 'sub', 'mul'];
        else if (phase === 4) opChoices = ['add', 'sub', 'mul'];
        else if (phase === 5) opChoices = ['add', 'sub', 'mul', 'div'];
        else if (phase === 6) opChoices = ['add', 'sub', 'mul', 'div'];

        const op = opChoices[Math.floor(Math.random() * opChoices.length)];

        let q = '';
        let a = 0;

        if (op === 'add') {
            let n1 = 0, n2 = 0;
            if (phase <= 2) { n1 = this.getRandomInt(1); n2 = this.getRandomInt(1); }
            else if (phase === 3) { n1 = this.getRandomInt(2); n2 = this.getRandomInt(1); }
            else if (phase === 4) { n1 = this.getRandomInt(2); n2 = this.getRandomInt(2); }
            else if (phase === 5) { n1 = this.getRandomInt(3); n2 = this.getRandomInt(2); }
            else if (phase === 6) { n1 = this.getRandomInt(4); n2 = this.getRandomInt(3); }
            q = `${n1} + ${n2}`;
            a = n1 + n2;
        } 
        else if (op === 'sub') {
            let n1 = 0, n2 = 0;
            if (phase <= 2) { n1 = this.getRandomInt(1); n2 = this.getRandomInt(1); }
            else if (phase === 3) { n1 = this.getRandomInt(2); n2 = this.getRandomInt(1); }
            else if (phase === 4) { n1 = this.getRandomInt(2); n2 = this.getRandomInt(2); }
            else if (phase === 5) { n1 = this.getRandomInt(3); n2 = this.getRandomInt(2); }
            else if (phase === 6) { n1 = this.getRandomInt(4); n2 = this.getRandomInt(3); }
            
            if (n2 > n1) [n1, n2] = [n2, n1];
            q = `${n1} - ${n2}`;
            a = n1 - n2;
        }
        else if (op === 'mul') {
            let n1 = 0, n2 = 0;
            if (phase === 2) {
                n1 = Math.floor(Math.random() * 5) + 1; // 1 to 5
                n2 = this.getRandomInt(1);
            }
            else if (phase === 3) {
                n1 = Math.floor(Math.random() * 5) + 6; // 6 to 10
                n2 = this.getRandomInt(1);
            }
            else if (phase === 4) { n1 = this.getRandomInt(2); n2 = this.getRandomInt(1); }
            else if (phase === 5) { n1 = this.getRandomInt(3); n2 = this.getRandomInt(1); }
            else if (phase === 6) { n1 = this.getRandomInt(4); n2 = this.getRandomInt(1); }
            q = `${n1} × ${n2}`;
            a = n1 * n2;
        }
        else if (op === 'div') {
            let divisor = 0, dividend = 0;
            if (phase === 5) {
                divisor = this.getRandomInt(1);
                let quotient = this.getRandomInt(1);
                dividend = divisor * quotient;
            }
            else if (phase === 6) {
                divisor = this.getRandomInt(1);
                let quotient = this.getRandomInt(2);
                dividend = divisor * quotient;
            }
            q = `${dividend} ÷ ${divisor}`;
            a = dividend / divisor;
        }

        return this.formatResult(q, a);
    },

    formatResult(question, answer) {
        if (isNaN(answer) || answer === null || answer === undefined) answer = 0;
        
        // Generate 5 incorrect answers
        let distractors = new Set();
        let attempts = 0;
        while(distractors.size < 5 && attempts < 100) {
            attempts++;
            let offset = Math.floor(Math.random() * 10) + 1;
            let sign = Math.random() > 0.5 ? 1 : -1;
            let wrong = answer + (offset * sign);
            if (wrong >= 0 && wrong !== answer) {
                distractors.add(wrong);
            }
        }

        let options = Array.from(distractors);
        options.push(answer);
        // Shuffle options
        options.sort(() => Math.random() - 0.5);

        return {
            question: question,
            answer: answer,
            options: options // array of 6 elements
        };
    },

    formatLluviaResult(question, answer) {
        if (isNaN(answer) || answer === null || answer === undefined) answer = 0;
        
        // Generate 2 incorrect answers
        let distractors = new Set();
        let attempts = 0;
        while(distractors.size < 2 && attempts < 100) {
            attempts++;
            let offset = Math.floor(Math.random() * 10) + 1;
            let sign = Math.random() > 0.5 ? 1 : -1;
            let wrong = answer + (offset * sign);
            if (wrong >= 0 && wrong !== answer) {
                distractors.add(wrong);
            }
        }

        let options = Array.from(distractors);
        options.push(answer);
        // Shuffle options
        options.sort(() => Math.random() - 0.5);

        return {
            question: question,
            answer: answer,
            options: options // array of 3 elements
        };
    },

    generateLluviaProblem(difficultyOrConfig) {
        let question = '';
        let answer = 0;
        let op = 'add';

        if (typeof difficultyOrConfig === 'string') {
            // Standard Difficulty Mode
            const difficulty = difficultyOrConfig; // 'facil', 'medio', 'dificil', 'imposible'
            if (difficulty === 'facil') {
                op = Math.random() > 0.5 ? 'add' : 'sub';
                if (op === 'add') {
                    let n1 = this.getRandomInt(1);
                    let n2 = this.getRandomInt(1);
                    question = `${n1} + ${n2}`;
                    answer = n1 + n2;
                } else {
                    let n1 = this.getRandomInt(1);
                    let n2 = this.getRandomInt(1);
                    if (n1 < n2) [n1, n2] = [n2, n1];
                    question = `${n1} - ${n2}`;
                    answer = n1 - n2;
                }
            } else if (difficulty === 'medio') {
                const choices = ['add', 'sub', 'mul'];
                op = choices[Math.floor(Math.random() * choices.length)];
                if (op === 'add') {
                    let n1 = this.getRandomInt(2);
                    let n2 = this.getRandomInt(1);
                    question = `${n1} + ${n2}`;
                    answer = n1 + n2;
                } else if (op === 'sub') {
                    let n1 = this.getRandomInt(2);
                    let n2 = this.getRandomInt(1);
                    if (n1 < n2) [n1, n2] = [n2, n1];
                    question = `${n1} - ${n2}`;
                    answer = n1 - n2;
                } else if (op === 'mul') {
                    let n1 = this.getRandomInt(1);
                    let n2 = this.getRandomInt(1);
                    question = `${n1} × ${n2}`;
                    answer = n1 * n2;
                }
            } else if (difficulty === 'dificil') {
                const choices = ['add', 'sub', 'mul', 'div'];
                op = choices[Math.floor(Math.random() * choices.length)];
                if (op === 'add') {
                    let n1 = this.getRandomInt(2);
                    let n2 = this.getRandomInt(2);
                    question = `${n1} + ${n2}`;
                    answer = n1 + n2;
                } else if (op === 'sub') {
                    let n1 = this.getRandomInt(2);
                    let n2 = this.getRandomInt(2);
                    if (n1 < n2) [n1, n2] = [n2, n1];
                    question = `${n1} - ${n2}`;
                    answer = n1 - n2;
                } else if (op === 'mul') {
                    let n1 = this.getRandomInt(2);
                    let n2 = this.getRandomInt(1);
                    question = `${n1} × ${n2}`;
                    answer = n1 * n2;
                } else if (op === 'div') {
                    let divisor = this.getRandomInt(1);
                    let quotient = this.getRandomInt(1);
                    let attempts = 0;
                    while (divisor * quotient > 9 && attempts < 100) {
                        divisor = this.getRandomInt(1);
                        quotient = this.getRandomInt(1);
                        attempts++;
                    }
                    if (divisor * quotient > 9) {
                        divisor = 2;
                        quotient = 3;
                    }
                    let dividend = divisor * quotient;
                    question = `${dividend} ÷ ${divisor}`;
                    answer = quotient;
                }
            } else if (difficulty === 'imposible') {
                const choices = ['add', 'sub', 'mul', 'div'];
                op = choices[Math.floor(Math.random() * choices.length)];
                if (op === 'add') {
                    let n1 = this.getRandomInt(3);
                    let n2 = this.getRandomInt(3);
                    question = `${n1} + ${n2}`;
                    answer = n1 + n2;
                } else if (op === 'sub') {
                    let n1 = this.getRandomInt(3);
                    let n2 = this.getRandomInt(3);
                    if (n1 < n2) [n1, n2] = [n2, n1];
                    question = `${n1} - ${n2}`;
                    answer = n1 - n2;
                } else if (op === 'mul') {
                    let n1 = this.getRandomInt(3);
                    let n2 = this.getRandomInt(1);
                    question = `${n1} × ${n2}`;
                    answer = n1 * n2;
                } else if (op === 'div') {
                    let divisor = this.getRandomInt(1);
                    let quotient = this.getRandomInt(2);
                    let minQ = Math.ceil(10 / divisor);
                    let maxQ = Math.floor(99 / divisor);
                    if (minQ <= maxQ) {
                        quotient = Math.floor(Math.random() * (maxQ - minQ + 1)) + minQ;
                    } else {
                        divisor = 2;
                        quotient = 30;
                    }
                    let dividend = divisor * quotient;
                    question = `${dividend} ÷ ${divisor}`;
                    answer = quotient;
                }
            }
        } else {
            // Custom Config Mode
            const config = difficultyOrConfig;
            
            if (config.mode === 'tables' || config.tables) {
                const table = config.tables[Math.floor(Math.random() * config.tables.length)];
                const multiplier = Math.floor(Math.random() * 10) + 1;
                question = `${table} × ${multiplier}`;
                answer = table * multiplier;
            } else {
                const ops = config.ops;
                op = ops[Math.floor(Math.random() * ops.length)];

                if (op === 'add') {
                    const conf = config.add;
                    let numbers = [];
                    for(let i=0; i<conf.count; i++) numbers.push(this.getRandomInt(conf.digits));
                    question = numbers.join(' + ');
                    answer = numbers.reduce((a, b) => a + b, 0);
                } 
                else if (op === 'sub') {
                    const conf = config.sub;
                    let n1 = this.getRandomInt(conf.digits1);
                    let n2 = this.getRandomInt(conf.digits2);
                    if (n1 < n2) [n1, n2] = [n2, n1];
                    question = `${n1} - ${n2}`;
                    answer = n1 - n2;
                }
                else if (op === 'mul') {
                    const conf = config.mul;
                    let n1 = this.getRandomInt(conf.digits1);
                    let n2 = this.getRandomInt(conf.digits2);
                    question = `${n1} × ${n2}`;
                    answer = n1 * n2;
                }
                else if (op === 'div') {
                    const conf = config.div;
                    let divisor = this.getRandomInt(conf.divisorDigits);
                    let qDigits = Math.max(1, conf.dividendDigits - conf.divisorDigits);
                    
                    let minDividend = Math.pow(10, conf.dividendDigits - 1);
                    let maxDividend = Math.pow(10, conf.dividendDigits) - 1;
                    
                    let minQ = Math.ceil(minDividend / divisor);
                    let maxQ = Math.floor(maxDividend / divisor);
                    let quotient = 2;
                    if (minQ <= maxQ) {
                        quotient = Math.floor(Math.random() * (maxQ - minQ + 1)) + minQ;
                    }
                    
                    let dividend = divisor * quotient;
                    question = `${dividend} ÷ ${divisor}`;
                    answer = quotient;
                }
            }
        }

        return this.formatLluviaResult(question, answer);
    }

};
