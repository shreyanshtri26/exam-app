export interface IQuestion {
    _id: string;
    text: string;
    options: string[];
    correctOption: number;
  }
  
  export interface IAnswer {
    questionId: string;
    selectedOption: number;
  }
  
  export interface IResult {
    score: number;
    total: number;
  }