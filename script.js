class Calculator {
    constructor(previousOperandTextElement, currentOperandTextElement) {
        this.previousOperandTextElement = previousOperandTextElement;
        this.currentOperandTextElement = currentOperandTextElement;
        this.memory = 0;
        this.magicMode = true;
        this.targetValue = this.generateTargetValue();
        this.clear();
    }

    generateTargetValue() {
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth() + 1;
        const day = now.getDate();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        
        return parseInt(
            year.toString() +
            month.toString().padStart(2, '0') +
            day.toString().padStart(2, '0') +
            hours.toString().padStart(2, '0') +
            minutes.toString().padStart(2, '0')
        );
    }

    getTimeString() {
        const now = new Date();
        return `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.clearMagicEffects();
    }

    clearEntry() {
        this.currentOperand = '0';
        this.clearMagicEffects();
    }

    clearMagicEffects() {
        const magicHint = document.querySelector('.magic-hint');
        const timeDisplay = document.querySelector('.time-display');
        const magicMessage = document.querySelector('.magic-message');
        const calculator = document.querySelector('.calculator');
        const currentOperand = document.querySelector('.current-operand');
        
        if (magicHint) {
            magicHint.textContent = '✨ 魔术模式已开启';
            magicHint.style.color = '#858585';
        }
        
        if (timeDisplay) {
            timeDisplay.style.opacity = '0';
        }
        
        if (magicMessage) {
            magicMessage.style.opacity = '0';
        }
        
        if (calculator) {
            calculator.classList.remove('magic-active');
        }
        
        if (currentOperand) {
            currentOperand.classList.remove('magic-result');
        }
    }

    delete() {
        if (this.currentOperand === '0') return;
        if (this.currentOperand.length === 1) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.toString().slice(0, -1);
        }
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number.toString();
        } else {
            this.currentOperand = this.currentOperand.toString() + number.toString();
        }
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '0';
    }

    compute() {
        if (this.magicMode) {
            let computation;
            const prev = parseFloat(this.previousOperand);
            const current = parseFloat(this.currentOperand);
            
            if (isNaN(prev) || isNaN(current)) return;
            
            switch (this.operation) {
                case '+':
                    computation = prev + current;
                    break;
                case '-':
                    computation = prev - current;
                    break;
                case '×':
                    computation = prev * current;
                    break;
                case '÷':
                    if (current === 0) {
                        alert('不能除以零');
                        this.clear();
                        return;
                    }
                    computation = prev / current;
                    break;
                default:
                    return;
            }
            
            this.targetValue = this.generateTargetValue();
            
            if (computation > this.targetValue) {
                this.currentOperand = this.targetValue;
                this.operation = undefined;
                this.previousOperand = '';
                this.triggerMagicEffect();
                return;
            }
            
            this.currentOperand = computation;
            this.operation = undefined;
            this.previousOperand = '';
            return;
        }
        
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    alert('不能除以零');
                    this.clear();
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }
        this.currentOperand = computation;
        this.operation = undefined;
        this.previousOperand = '';
    }

    triggerMagicEffect() {
        const magicHint = document.querySelector('.magic-hint');
        const timeDisplay = document.querySelector('.time-display');
        const magicMessage = document.querySelector('.magic-message');
        const calculator = document.querySelector('.calculator');
        const currentOperand = document.querySelector('.current-operand');
        
        if (magicHint) {
            magicHint.textContent = '✨ 惊喜定格！';
            magicHint.style.color = '#ffd700';
        }
        
        if (timeDisplay) {
            timeDisplay.textContent = this.getTimeString();
            timeDisplay.style.opacity = '1';
        }
        
        if (magicMessage) {
            magicMessage.textContent = '希望屏幕前的观众，每一位都能够定住惊喜，每一天都能把握住当下的幸福。';
            magicMessage.style.opacity = '1';
        }
        
        if (calculator) {
            calculator.classList.add('magic-active');
        }
        
        if (currentOperand) {
            currentOperand.classList.add('magic-result');
        }
        
        setTimeout(() => {
            if (magicHint) {
                magicHint.textContent = '✨ 魔术模式已开启';
                magicHint.style.color = '#858585';
            }
            
            if (calculator) {
                calculator.classList.remove('magic-active');
            }
            
            if (currentOperand) {
                currentOperand.classList.remove('magic-result');
            }
        }, 5000);
    }

    square() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        this.currentOperand = current * current;
    }

    squareRoot() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        if (current < 0) {
            alert('负数不能开平方根');
            return;
        }
        this.currentOperand = Math.sqrt(current);
    }

    reciprocal() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        if (current === 0) {
            alert('不能计算零的倒数');
            return;
        }
        this.currentOperand = 1 / current;
    }

    toggleSign() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        this.currentOperand = -current;
    }

    memoryClear() {
        this.memory = 0;
    }

    memoryRecall() {
        this.currentOperand = this.memory.toString();
    }

    memoryAdd() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        this.memory += current;
    }

    memorySubtract() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        this.memory -= current;
    }

    memoryStore() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        this.memory = current;
    }

    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
        }
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        this.currentOperandTextElement.innerText = this.getDisplayNumber(this.currentOperand);
        if (this.operation != null) {
            this.previousOperandTextElement.innerText = 
                `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandTextElement.innerText = '';
        }
    }
}

const previousOperandTextElement = document.querySelector('.previous-operand');
const currentOperandTextElement = document.querySelector('.current-operand');
const calculator = new Calculator(previousOperandTextElement, currentOperandTextElement);

const numberButtons = document.querySelectorAll('.btn-number');
const operationButtons = document.querySelectorAll('.btn-operator');
const functionButtons = document.querySelectorAll('.btn-function');
const memoryButtons = document.querySelectorAll('.btn-memory');
const equalsButton = document.querySelector('.btn-equals');
const deleteButton = document.querySelector('.btn-delete');
const clearButton = document.querySelector('.btn-clear');
const ceButton = document.querySelector('.btn-ce');

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.innerText);
        calculator.updateDisplay();
    });
});

operationButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.innerText);
        calculator.updateDisplay();
    });
});

functionButtons.forEach(button => {
    button.addEventListener('click', () => {
        const func = button.innerText;
        switch (func) {
            case 'x²':
                calculator.square();
                break;
            case '√x':
                calculator.squareRoot();
                break;
            case '1/x':
                calculator.reciprocal();
                break;
            case '±':
                calculator.toggleSign();
                break;
        }
        calculator.updateDisplay();
    });
});

memoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        const func = button.innerText;
        switch (func) {
            case 'MC':
                calculator.memoryClear();
                break;
            case 'MR':
                calculator.memoryRecall();
                break;
            case 'M+':
                calculator.memoryAdd();
                break;
            case 'M-':
                calculator.memorySubtract();
                break;
            case 'MS':
                calculator.memoryStore();
                break;
        }
        calculator.updateDisplay();
    });
});

equalsButton.addEventListener('click', () => {
    calculator.compute();
    calculator.updateDisplay();
});

clearButton.addEventListener('click', () => {
    calculator.clear();
    calculator.updateDisplay();
});

ceButton.addEventListener('click', () => {
    calculator.clearEntry();
    calculator.updateDisplay();
});

deleteButton.addEventListener('click', () => {
    calculator.delete();
    calculator.updateDisplay();
});

document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9' || e.key === '.') {
        calculator.appendNumber(e.key);
        calculator.updateDisplay();
    }
    if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        let operation = e.key;
        if (operation === '*') operation = '×';
        if (operation === '/') operation = '÷';
        calculator.chooseOperation(operation);
        calculator.updateDisplay();
    }
    if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculator.compute();
        calculator.updateDisplay();
    }
    if (e.key === 'Backspace') {
        calculator.delete();
        calculator.updateDisplay();
    }
    if (e.key === 'Escape') {
        calculator.clear();
        calculator.updateDisplay();
    }
    if (e.key === 'Delete') {
        calculator.clearEntry();
        calculator.updateDisplay();
    }
});