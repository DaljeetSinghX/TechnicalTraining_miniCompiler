#include <iostream>
#include <string>
#include <vector>
#include <cctype>
#include <memory>
#include <map>
#include <fstream>
#include <bitset>

using namespace std;

// ================= TOKENS =================
enum class TokenType {
    NUMBER, IDENTIFIER,
    PLUS, MINUS, MUL, DIV,
    ASSIGN, SEMICOLON,
    LPAREN, RPAREN,
    PRINT, END
};

struct Token {
    TokenType type;
    string value;
};

// ================= LEXER =================
vector<Token> tokenize(const string& src) {
    cout << "\n--- LEXICAL ANALYSIS STARTED ---\n";

    vector<Token> tokens;
    int i = 0;

    while (i < src.size()) {
        if (isspace(src[i])) { i++; continue; }

        if (isdigit(src[i])) {
            string num;
            while (isdigit(src[i])) num += src[i++];
            tokens.push_back({TokenType::NUMBER, num});
            cout << "NUMBER -> " << num << endl;
        }
        else if (isalpha(src[i])) {
            string id;
            while (isalnum(src[i])) id += src[i++];

            if (id == "print") {
                tokens.push_back({TokenType::PRINT, id});
                cout << "KEYWORD -> print\n";
            } else {
                tokens.push_back({TokenType::IDENTIFIER, id});
                cout << "IDENTIFIER -> " << id << endl;
            }
        }
        else {
            switch (src[i]) {
                case '+': tokens.push_back({TokenType::PLUS, "+"}); cout << "PLUS -> +\n"; break;
                case '-': tokens.push_back({TokenType::MINUS, "-"}); cout << "MINUS -> -\n"; break;
                case '*': tokens.push_back({TokenType::MUL, "*"}); cout << "MUL -> *\n"; break;
                case '/': tokens.push_back({TokenType::DIV, "/"}); cout << "DIV -> /\n"; break;
                case '=': tokens.push_back({TokenType::ASSIGN, "="}); cout << "ASSIGN -> =\n"; break;
                case ';': tokens.push_back({TokenType::SEMICOLON, ";"}); cout << "SEMICOLON -> ;\n"; break;
                case '(': tokens.push_back({TokenType::LPAREN, "("}); cout << "LPAREN -> (\n"; break;
                case ')': tokens.push_back({TokenType::RPAREN, ")"}); cout << "RPAREN -> )\n"; break;
                default:
                    cout << "Unknown char: " << src[i] << endl;
            }
            i++;
        }
    }

    tokens.push_back({TokenType::END, ""});
    cout << "--- LEXICAL ANALYSIS COMPLETED ---\n";
    return tokens;
}

// ================= AST =================
struct AST { virtual ~AST() {} };

struct Num : AST { int value; Num(int v) : value(v) {} };
struct Var : AST { string name; Var(string n) : name(n) {} };

struct BinOp : AST {
    char op;
    unique_ptr<AST> left, right;
    BinOp(char o, unique_ptr<AST> l, unique_ptr<AST> r)
        : op(o), left(move(l)), right(move(r)) {}
};

struct Assign : AST {
    string name;
    unique_ptr<AST> expr;
    Assign(string n, unique_ptr<AST> e) : name(n), expr(move(e)) {}
};

struct Print : AST {
    unique_ptr<AST> expr;
    Print(unique_ptr<AST> e) : expr(move(e)) {}
};

// ================= AST PRINT =================
void printAST(AST* node, int indent = 0) {
    string space(indent, ' ');

    if (auto n = dynamic_cast<Num*>(node))
        cout << space << "Number: " << n->value << endl;

    else if (auto v = dynamic_cast<Var*>(node))
        cout << space << "Variable: " << v->name << endl;

    else if (auto b = dynamic_cast<BinOp*>(node)) {
        cout << space << "Operator: " << b->op << endl;
        printAST(b->left.get(), indent + 2);
        printAST(b->right.get(), indent + 2);
    }
}

// ================= BINARY TRANSLATION =================
void printTokenToBinaryMapping(const vector<Token>& tokens) {
    cout << "\n--- TOKEN TO BINARY MAPPING ---\n";
    for (const auto& t : tokens) {
        if (t.type == TokenType::END) continue;
        cout << "Token '" << t.value << "' \t-> ";
        if (t.type == TokenType::NUMBER) {
            cout << "0010_" << bitset<8>(stoi(t.value)) << endl;
        } else if (t.type == TokenType::IDENTIFIER) {
            cout << "0001_";
            for (char c : t.value) cout << bitset<8>(c);
            cout << endl;
        } else if (t.type == TokenType::PLUS) cout << "1000" << endl;
        else if (t.type == TokenType::MINUS) cout << "1001" << endl;
        else if (t.type == TokenType::MUL) cout << "1010" << endl;
        else if (t.type == TokenType::DIV) cout << "1011" << endl;
        else if (t.type == TokenType::ASSIGN) cout << "1100" << endl;
        else if (t.type == TokenType::SEMICOLON) cout << "1101" << endl;
        else if (t.type == TokenType::LPAREN) cout << "1110" << endl;
        else if (t.type == TokenType::RPAREN) cout << "1111" << endl;
        else if (t.type == TokenType::PRINT) cout << "0011" << endl;
        else cout << "0000" << endl;
    }
}

string generateBinary(AST* node) {
    if (auto n = dynamic_cast<Num*>(node)) return "0010_" + bitset<8>(n->value).to_string();
    if (auto v = dynamic_cast<Var*>(node)) {
        string b = "0001_";
        for (char c : v->name) b += bitset<8>(c).to_string();
        return b;
    }
    if (auto b = dynamic_cast<BinOp*>(node)) {
        string l = generateBinary(b->left.get());
        string r = generateBinary(b->right.get());
        string op_bin = "";
        switch (b->op) {
            case '+': op_bin = "1000"; break;
            case '-': op_bin = "1001"; break;
            case '*': op_bin = "1010"; break;
            case '/': op_bin = "1011"; break;
        }
        return l + " " + op_bin + " " + r;
    }
    return "";
}

// ================= PARSER =================
class Parser {
    vector<Token> tokens;
    int pos = 0;

    Token current() { return tokens[pos]; }
    void advance() { if (pos < tokens.size()) pos++; }

    unique_ptr<AST> factor() {
        Token t = current();

        if (t.type == TokenType::NUMBER) {
            advance();
            return make_unique<Num>(stoi(t.value));
        }
        if (t.type == TokenType::IDENTIFIER) {
            advance();
            return make_unique<Var>(t.value);
        }
        if (t.type == TokenType::LPAREN) {
            advance();
            auto node = expr();
            advance();
            return node;
        }
        return nullptr;
    }

    unique_ptr<AST> term() {
        auto node = factor();
        while (current().type == TokenType::MUL || current().type == TokenType::DIV) {
            char op = current().value[0];
            advance();
            node = make_unique<BinOp>(op, move(node), factor());
        }
        return node;
    }

    unique_ptr<AST> expr() {
        auto node = term();
        while (current().type == TokenType::PLUS || current().type == TokenType::MINUS) {
            char op = current().value[0];
            advance();
            node = make_unique<BinOp>(op, move(node), term());
        }
        return node;
    }

public:
    Parser(vector<Token> t) : tokens(t) {}

    vector<unique_ptr<AST>> parse() {
        cout << "\n--- SYNTAX ANALYSIS ---\n";
        vector<unique_ptr<AST>> stmts;

        while (current().type != TokenType::END) {
            if (current().type == TokenType::IDENTIFIER &&
                tokens[pos+1].type == TokenType::ASSIGN) {

                string name = current().value;
                advance(); advance();
                auto e = expr();
                advance();

                cout << "Assign: " << name << endl;
                printAST(e.get(), 2);

                stmts.push_back(make_unique<Assign>(name, move(e)));
            }
            else if (current().type == TokenType::PRINT) {
                advance();
                auto e = expr();
                advance();

                cout << "Print:\n";
                printAST(e.get(), 2);

                stmts.push_back(make_unique<Print>(move(e)));
            }
            else advance();
        }

        return stmts;
    }
};

// ================= TAC =================
int tempCount = 0;
string newTemp() { return "t" + to_string(tempCount++); }

string generateTAC(AST* node) {
    if (auto n = dynamic_cast<Num*>(node)) return to_string(n->value);
    if (auto v = dynamic_cast<Var*>(node)) return v->name;

    if (auto b = dynamic_cast<BinOp*>(node)) {
        string l = generateTAC(b->left.get());
        string r = generateTAC(b->right.get());
        string t = newTemp();
        cout << t << " = " << l << " " << b->op << " " << r << endl;
        return t;
    }
    return "";
}

// ================= INTERPRETER =================
class Interpreter {
    map<string, int> vars;

    int eval(AST* node) {
        if (auto n = dynamic_cast<Num*>(node)) return n->value;
        if (auto v = dynamic_cast<Var*>(node)) return vars[v->name];

        if (auto b = dynamic_cast<BinOp*>(node)) {
            int l = eval(b->left.get());
            int r = eval(b->right.get());
            switch (b->op) {
                case '+': return l + r;
                case '-': return l - r;
                case '*': return l * r;
                case '/': return r != 0 ? l / r : 0;
            }
        }
        return 0;
    }

public:
    void run(vector<unique_ptr<AST>>& stmts) {
        cout << "\n--- INTERMEDIATE CODE (TAC) ---\n";

        for (auto& stmt : stmts) {
            if (auto a = dynamic_cast<Assign*>(stmt.get())) {
                string res = generateTAC(a->expr.get());
                cout << a->name << " = " << res << endl;
                vars[a->name] = eval(a->expr.get());
            }
            else if (auto p = dynamic_cast<Print*>(stmt.get())) {
                string res = generateTAC(p->expr.get());
                cout << "print " << res << endl;
            }
        }

        cout << "\n--- INTERMEDIATE CODE (BINARY MACHINE CODE) ---\n";
        for (auto& stmt : stmts) {
            if (auto a = dynamic_cast<Assign*>(stmt.get())) {
                string b = "0001_";
                for (char c : a->name) b += bitset<8>(c).to_string();
                string exprBin = generateBinary(a->expr.get());
                cout << b << " 1100 " << exprBin << endl;
            }
            else if (auto p = dynamic_cast<Print*>(stmt.get())) {
                string exprBin = generateBinary(p->expr.get());
                cout << "0011 " << exprBin << endl;
            }
        }

        cout << "\n--- EXECUTION OUTPUT ---\n";
        for (auto& stmt : stmts) {
            if (auto p = dynamic_cast<Print*>(stmt.get())) {
                cout << "Output: " << eval(p->expr.get()) << endl;
            }
        }
    }
};

// ================= MAIN =================
int main(int argc, char* argv[]) {
    string code = "";

    if (argc > 1) {
        ifstream file(argv[1]);
        if (!file.is_open()) {
            cerr << "Could not open file " << argv[1] << endl;
            return 1;
        }
        string line;
        while (getline(file, line)) {
            code += line + "\n";
        }
        file.close();
    } else {
        string line;
        while (getline(cin, line)) {
            code += line + "\n";
        }
    }

    cout << "\n--- SOURCE CODE ---\n";
    cout << code << endl;

    auto tokens = tokenize(code);
    printTokenToBinaryMapping(tokens);
    Parser parser(tokens);
    auto ast = parser.parse();

    Interpreter i;
    i.run(ast);

    return 0;
}