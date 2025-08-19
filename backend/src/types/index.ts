export interface IUser {
    username: string;
    password: string;
  }
  
  export interface IQuestion {
    text: string;
    options: string[];
    correctOption: number;
  }
  
  export interface IAnswer {
    questionId: string;
    selectedOption: number;
  }