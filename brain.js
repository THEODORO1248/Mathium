const subjects = [
    {id: "addition", name: "Adição"},
    {id: "subtraction", name: "Subtração"},
    {id: "multiplication", name: "Multiplicação"},
    {id: "divisionWithoutRemainder", name: "Divisão sem resto"},
    {id: "decimalNumbers", name: "Números decimais"},
    {id: "divisionWithRemainder", name: "Divisão com resto"},
    {id: "negativeNumbers", name: "Números negativos"},
    {id: "orderOfOperations", name: "Ordem das operações"},
    {id: "fractions", name: "Frações"},
    {id: "equivalentFractions", name: "Frações equivalentes e simplificação"},
    {id: "fractionOperations", name: "Operações com frações"},
    {id: "divisibilityRules", name: "Critérios de divisibilidade"},
    {id: "primeNumbers", name: "Números primos"},
    {id: "primeFactorization", name: "Fatoração em números primos"},
    {id: "lcmAndGcd", name: "MMC e MDC"},
    {id: "exponentiation", name: "Potenciação"},
    {id: "exponentRules", name: "Propriedades das potências"},
    {id: "roots", name: "Radiciação"},
    {id: "ratioAndProportion", name: "Razão e proporção"},
    {id: "ruleOfThree", name: "Regra de três"},
    {id: "percentages", name: "Porcentagem"},
    {id: "mean", name: "Média"},
    {id: "median", name: "Mediana"},
    {id: "scientificNotation", name: "Notação científica"},
    {id: "algebraicExpressions", name: "Expressões algébricas"},
    {id: "linearEquations", name: "Equações do primeiro grau"},
    {id: "cartesianPlane", name: "Plano cartesiano"},
    {id: "functions", name: "Funções"},
    {id: "linearFunctions", name: "Função afim"},
    {id: "inequalities", name: "Inequações"},
    {id: "twoVariableEquations", name: "Equações com duas variáveis"},
    {id: "systemsOfEquations", name: "Sistemas de equações"},
    {id: "threeVariableEquations", name: "Equações com três variáveis"},
    {id: "arithmeticProgressions", name: "Progressão aritmética (PA)"},
    {id: "geometricProgressions", name: "Progressão geométrica (PG)"},
    {id: "algebraicIdentities", name: "Produtos notáveis"},
    {id: "algebraicFactorization", name: "Fatoração algébrica"},
    {id: "quadraticEquations", name: "Equações do segundo grau"},
    {id: "quadraticFunctions", name: "Função quadrática"},
    {id: "pi", name: "Pi (π)"},
    {id: "sine", name: "Seno"},
    {id: "cosine", name: "Cosseno"},
    {id: "tangent", name: "Tangente"},
    {id: "unitCircle", name: "Círculo trigonométrico"},
    {id: "combinatorics", name: "Análise combinatória"},
    {id: "basicProbability", name: "Probabilidade básica"},
    {id: "exponentialFunctions", name: "Funções exponenciais"},
    {id: "logarithms", name: "Logaritmos"},
    {id: "eulerNumber", name: "Número de Euler (e)"},
    {id: "imaginaryNumbers", name: "Números imaginários"},
    {id: "complexNumbers", name: "Números complexos"},
    {id: "matrices", name: "Matrizes"},
    {id: "determinants", name: "Determinantes"},
    {id: "cubicEquations", name: "Equações do terceiro grau"},
    {id: "limits", name: "Limites"},
    {id: "derivatives", name: "Derivadas"},
    {id: "integrals", name: "Integrais"},
    {id: "infiniteSeries", name: "Séries infinitas"},
    {id: "differentialEquations", name: "Equações diferenciais"}
];
const container = document.getElementById("subjects");

subjects.forEach(subject => {
    const div = document.createElement("div");
    div.className = "subject-row";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = subject.id;
    const label = document.createElement("label");
    label.htmlFor = subject.id;
    label.textContent = subject.name;
    div.append(checkbox, label);
    container.append(div);
});
const addition = document.getElementById("addition");
const subtraction = document.getElementById("subtraction");
let learned = [];
subjects.forEach(subject => {
    const checkbox = document.getElementById(subject.id);

    checkbox.addEventListener("change", function() {
        if (checkbox.checked) {
            learned.push(subject.id);
        } else {
            learned = learned.filter(x => x !== subject.id);
        }
        console.log(learned);
    });
});

function removefromlearned(item) {
  learned = learned.filter(x => x !== item);
}