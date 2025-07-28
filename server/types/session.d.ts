import "express-session";

declare module "express-session" {
  interface SessionData {
    selectedPlan?: string;
  }
}