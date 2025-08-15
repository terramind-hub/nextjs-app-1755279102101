/**
 * TypeScript type definitions for PRD (Product Requirements Document) entities
 * and related data structures for the coding app PRD generator.
 */

// Core PRD interface representing a complete product requirements document
export interface PRD {
  id: string;
  title: string;
  description: string;
  targetUsers: string[];
  platforms: string[];
  coreFeatures: string[];
  techStack: string[];
  timeline: string;
  monetization: string;
  competitors: string[];
  category: string;
  createdAt: string;
  updatedAt: string;
  status: 'draft' | 'review' | 'approved' | 'archived';
  priority: 'low' | 'medium' | 'high' | 'critical';
  estimatedBudget?: string;
  teamSize?: number;
  successMetrics: string[];
  risks: string[];
  assumptions: string[];
  constraints: string[];
  userStories: UserStory[];
  technicalRequirements: TechnicalRequirement[];
  businessRequirements: BusinessRequirement[];
  complianceRequirements: string[];
  securityRequirements: string[];
}

// PRD category for organizing different types of applications
export interface PRDCategory {
  id: string;
  name: string;
  description: string;
  icon?: string;
  color?: string;
  examples: string[];
}

// Platform definitions for deployment targets
export interface Platform {
  id: string;
  name: string;
  type: 'web' | 'mobile' | 'desktop' | 'cloud' | 'embedded';
  description: string;
  requirements: string[];
  limitations: string[];
}

// Technology stack components
export interface TechStack {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'infrastructure' | 'tools' | 'testing';
  description: string;
  version?: string;
  pros: string[];
  cons: string[];
  learningCurve: 'easy' | 'moderate' | 'difficult';
  popularity: 'low' | 'medium' | 'high';
}

// User story structure for feature requirements
export interface UserStory {
  id: string;
  title: string;
  description: string;
  acceptanceCriteria: string[];
  priority: 'low' | 'medium' | 'high' | 'critical';
  estimatedEffort: string;
  dependencies: string[];
  tags: string[];
}

// Technical requirements and specifications
export interface TechnicalRequirement {
  id: string;
  category: 'performance' | 'scalability' | 'security' | 'integration' | 'compatibility';
  requirement: string;
  description: string;
  priority: 'must-have' | 'should-have' | 'could-have' | 'wont-have';
  testCriteria: string[];
}

// Business requirements and objectives
export interface BusinessRequirement {
  id: string;
  objective: string;
  description: string;
  successCriteria: string[];
  kpis: string[];
  stakeholders: string[];
  timeline: string;
}

// Target user persona definitions
export interface UserPersona {
  id: string;
  name: string;
  role: string;
  demographics: {
    age: string;
    location: string;
    experience: string;
    techSavviness: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  };
  goals: string[];
  painPoints: string[];
  behaviors: string[];
  tools: string[];
}

// Competitive analysis structure
export interface Competitor {
  id: string;
  name: string;
  type: 'direct' | 'indirect' | 'substitute';
  description: string;
  strengths: string[];
  weaknesses: string[];
  marketShare?: string;
  pricing?: string;
  targetAudience: string[];
  keyFeatures: string[];
}

// Risk assessment and mitigation
export interface Risk {
  id: string;
  category: 'technical' | 'business' | 'market' | 'regulatory' | 'operational';
  description: string;
  probability: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high' | 'critical';
  mitigation: string[];
  contingency: string[];
  owner: string;
}

// Success metrics and KPIs
export interface SuccessMetric {
  id: string;
  name: string;
  description: string;
  type: 'quantitative' | 'qualitative';
  target: string;
  measurement: string;
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly';
  baseline?: string;
}

// Timeline and milestone tracking
export interface Milestone {
  id: string;
  name: string;
  description: string;
  dueDate: string;
  dependencies: string[];
  deliverables: string[];
  status: 'not-started' | 'in-progress' | 'completed' | 'delayed' | 'cancelled';
  owner: string;
}

// Budget and resource allocation
export interface BudgetItem {
  id: string;
  category: 'development' | 'design' | 'infrastructure' | 'marketing' | 'operations' | 'other';
  item: string;
  description: string;
  estimatedCost: number;
  actualCost?: number;
  currency: string;
  timeline: string;
  justification: string;
}

// Team structure and roles
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  skills: string[];
  availability: string;
  responsibilities: string[];
  reportingTo?: string;
}

// PRD template for quick generation
export interface PRDTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  sections: string[];
  defaultValues: Partial<PRD>;
  customFields: CustomField[];
}

// Custom field definitions for flexible PRD structure
export interface CustomField {
  id: string;
  name: string;
  type: 'text' | 'textarea' | 'select' | 'multiselect' | 'number' | 'date' | 'boolean';
  required: boolean;
  options?: string[];
  defaultValue?: any;
  validation?: string;
}

// Export all types for easy importing
export type {
  PRD,
  PRDCategory,
  Platform,
  TechStack,
  UserStory,
  TechnicalRequirement,
  BusinessRequirement,
  UserPersona,
  Competitor,
  Risk,
  SuccessMetric,
  Milestone,
  BudgetItem,
  TeamMember,
  PRDTemplate,
  CustomField
};