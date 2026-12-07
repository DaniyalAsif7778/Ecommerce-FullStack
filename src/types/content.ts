export interface InformationSection {
  heading: string;
  body: string;
}

export interface InformationPageData {
  title: string;
  introduction: string;
  sections: InformationSection[];
}

export interface FAQItem {
  question: string;
  answer: string;
}
