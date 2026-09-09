import evAdoption from "@/assets/ev-adoption.jpg";
import chennaiMetro from "@/assets/chennai-metro.jpg";
import dashboard from "@/assets/ds-dashboard.jpg";
import network from "@/assets/ds-network.jpg";
import resumeScreen from "@/assets/resume-screening.jpg";
import aiLayoffs from "@/assets/ai-layoffs.jpg";
import type { Project } from "./works";

/** Edit weekly: data science practice copy and project list. */
export const dataScienceIntro = {
  eyebrow: "Practice",
  title: "Data Science.",
lead: "Applied ML and analysis — forecasting, clustering, retrieval-augmented generation, and interest on LLM evaluation for Indic languages, LLM-as-a-Judge.",  heroImage: network,
  heroAlt: "Faint network of light points connected by thin lines on deep black",
};

export const dataScienceProjects: Project[] = [
{
    id: "ev-adoption-nitt",
    title: "Electric Vehicle Adoption in India",
    client: "National Institute of Technology, Tiruchirappalli",
    year: "2021",
    discipline: "Machine Learning & Data Analysis",
    summary:
      "Developed ML models in Python (Scikit-Learn, TensorFlow) analyzing consumer behavior and adoption inclination for EVs in India. Conducted data visualization in Tableau and presented key insights to domain academicians.",
    image: evAdoption,
    alt: "Hand drawn ink scatter plot and trend curve on warm paper beside two loupes",
  },
{
    id: "chennai-metro-demand",
    title: "Demand Prediction for Chennai Metro Facility",
    client: "Chennai Metro Rail Corporation",
    year: "2021",
    discipline: "Machine Learning & Deep Learning",
    summary:
      "Linear Regression and ANN models predicting Chennai Metro station demand to pinpoint low-performing stops. Applied log transformations and handled outliers in Scikit-Learn to hit an RMSE of 0.55, then improved performance to 0.29 using Keras.",
    image: chennaiMetro,
    alt: "Printed model report with a small ink and ochre scatter chart on a wooden table",
  },
  {
    id: "automated-resume-screening",
    title: "Automated Resume Screening with NLP",
    client: "Personal Project",
    year: "2023",
    discipline: "Natural Language Processing",
    summary:
      "Objective resume screening system trained on 2,300+ resumes using TF-IDF cosine similarity for dataset labeling. Feature extraction via Word2Vec combined with SVM, Bi-LSTM, and BERT modeling achieved a top F1-score of 0.74.",
    image: resumeScreen,
    alt: "Laptop showing a minimal black and white analytics dashboard on a pale oak table",
  },
  {
    id: "ai-layoffs-postgresql",
    title: "AI Impact on Job Market & Tech Layoffs",
    client: "Personal Project",
    year: "2024",
    discipline: "Database Engineering & SQL Analytics",
    summary:
      "End-to-end PostgreSQL pipeline converting raw Kaggle datasets into a clean relational schema across 23 industries. Utilized complex joins and window functions (rankings, running totals) to quantify hiring/layoff velocity amid AI adoption.",
    image: aiLayoffs,
    alt: "Laptop showing a minimal black and white analytics dashboard on a pale oak table",
  },
];

export const dataScienceSkills = [
  {
    title: "Modelling",
    body: "Regression, tree ensembles, clustering and time series. Chosen for the question, evaluated honestly, never for the sake of the technique.",
  },
  {
    title: "Analysis",
    body: "Cleaning, feature work and exploratory analysis in Python and SQL, with the assumptions written down where a client can read them.",
  },
  {
    title: "Handover",
    body: "Notebooks, a short written report and a dashboard when one helps. The work should keep running after the engagement ends.",
  },
];
