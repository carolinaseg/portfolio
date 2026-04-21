export type A11yNode = {
  target: string[];
  html: string;
};

export type A11yIssue = {
  id: string;
  description: string;
  impact: "minor" | "moderate" | "serious" | "critical" | null;
  nodes: A11yNode[];
};

export type HighlightOptions = {
  scroll?: boolean;
  focus?: boolean;
};

export type Suggestion = {
  title: string;
  code: string;
};

export type AIFixState =
  | {
      status: "idle";
    }
  | {
      status: "loading";
    }
  | {
      status: "success";
      explanation: string;
      fixedCode: string;
    }
  | {
      status: "error";
      message: string;
    };
