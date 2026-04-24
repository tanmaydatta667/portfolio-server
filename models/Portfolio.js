import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema(
  {
    id: { type: String, default: 'portfolio-main', unique: true },
    person: {
      name: String,
      title: String,
      institution: String,
      location: String,
      email: String,
      phone: String,
      about: String,
      interests: [String],
      links: [{
        label: String,
        url: String,
        icon: String
      }],
      image: String
    },
    publications: [{
      authors: String,
      year: Number,
      title: String,
      journal: String,
      details: String,
      url: String
    }],
    underReview: [{
      title: String,
      journal: String
    }],
    workingPapers: [{
      title: String,
      role: String
    }],
    research: [{
      role: String,
      color: String,
      dept: String,
      projects: [{
        period: String,
        title: String,
        funder: String,
        bullets: [String]
      }]
    }],
    conferences: [{
      type: { type: String },
      event: String,
      location: String,
      date: String,
      note: String
    }],
    experience: [{
      role: String,
      org: String,
      location: String,
      period: String,
      bullets: [String],
      award: String
    }],
    leadership: [{
      role: String,
      org: String,
      period: String,
      icon: String
    }],
    skills: [String],
    competencies: [String],
    trainings: [{
      title: String,
      period: String
    }],
    workshops: [{
      title: String,
      description: String,
      organizer: String,
      date: String,
      mode: String
    }],
    education: [{
      degree: String,
      school: String,
      location: String,
      year: String
    }],
    tests: [{
      name: String,
      score: String
    }],
    cvUrl: String
  },
  { timestamps: true }
);

export const Portfolio = mongoose.model('Portfolio', portfolioSchema);
