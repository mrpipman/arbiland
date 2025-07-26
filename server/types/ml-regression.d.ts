declare module 'ml-regression' {
  export class SimpleLinearRegression {
    constructor(x: number[], y: number[]);
    slope: number;
    intercept: number;
    score(x: number[], y: number[]): number;
    predict(x: number): number;
  }
}