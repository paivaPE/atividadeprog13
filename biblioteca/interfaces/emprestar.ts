export interface emprestar {
    sedisponivel(): boolean;
    marcarcomoemprestado(): void;
    marcarcomodevolvido(): void;
    prazoemprestimo(): number;
}