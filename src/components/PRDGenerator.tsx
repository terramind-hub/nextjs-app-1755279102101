'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface FormData {
  appName: string;
  appType: string;
  targetAudience: string;
  coreFeatures: string;
  techPreferences: string;
}

export default function PRDGenerator() {
  const [formData, setFormData] = useState<FormData>({
    appName: '',
    appType: '',
    targetAudience: '',
    coreFeatures: '',
    techPreferences: ''
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [generatedPRD, setGeneratedPRD] = useState<string>('');

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const isFormValid = () => {
    return Object.values(formData).every(value => value.trim() !== '');
  };

  const generatePRD = async () => {
    if (!isFormValid()) return;
    
    setIsLoading(true);
    
    try {
      // Simulate AI generation with a delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const prd = `# Product Requirements Document: ${formData.appName}

## 1. Executive Summary
${formData.appName} is a ${formData.appType} application designed to serve ${formData.targetAudience}. This document outlines the comprehensive requirements for developing a modern, scalable solution.

## 2. Product Overview
### 2.1 Vision
To create an innovative ${formData.appType} application that addresses the core needs of our target audience through intuitive design and robust functionality.

### 2.2 Target Users
${formData.targetAudience}

### 2.3 Platform
- **Type**: ${formData.appType.charAt(0).toUpperCase() + formData.appType.slice(1)} Application
- **Technology Stack**: ${formData.techPreferences}

## 3. Core Features
${formData.coreFeatures}

## 4. Technical Requirements
### 4.1 Frontend
- Framework: ${formData.techPreferences === 'react' ? 'React with Next.js' : formData.techPreferences === 'vue' ? 'Vue.js with Nuxt' : formData.techPreferences === 'angular' ? 'Angular' : 'React Native'}
- Styling: Tailwind CSS
- State Management: ${formData.techPreferences === 'react' ? 'Zustand/Redux' : formData.techPreferences === 'vue' ? 'Pinia' : 'NgRx'}

### 4.2 Backend
- API: RESTful/GraphQL
- Database: PostgreSQL/MongoDB
- Authentication: JWT/OAuth 2.0
- Hosting: Vercel/AWS/Azure

## 5. User Experience
### 5.1 Design Principles
- Intuitive navigation
- Responsive design
- Accessibility compliance (WCAG 2.1)
- Performance optimization

### 5.2 User Journey
1. Onboarding and registration
2. Core feature discovery
3. Regular usage patterns
4. Advanced feature adoption

## 6. Security & Compliance
- Data encryption in transit and at rest
- GDPR compliance
- Regular security audits
- User privacy protection

## 7. Success Metrics
- User acquisition rate
- User retention (30-day, 90-day)
- Feature adoption rates
- Performance metrics (load time, uptime)
- User satisfaction scores

## 8. Timeline
- **Phase 1**: MVP Development (8-12 weeks)
- **Phase 2**: Beta Testing (4-6 weeks)
- **Phase 3**: Production Launch (2-4 weeks)
- **Phase 4**: Post-launch optimization (ongoing)

## 9. Risks & Mitigation
- Technical complexity: Phased development approach
- Market competition: Unique value proposition focus
- Resource constraints: Agile methodology adoption
- User adoption: Comprehensive testing and feedback loops

## 10. Conclusion
${formData.appName} represents a strategic opportunity to deliver value to ${formData.targetAudience} through innovative ${formData.appType} technology. Success depends on careful execution of this requirements document and continuous iteration based on user feedback.`;

      setGeneratedPRD(prd);
    } catch (error) {
      console.error('Error generating PRD:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedPRD);
    } catch (error) {
      // Fallback for browsers that don't support clipboard API
      const textArea = document.createElement('textarea');
      textArea.value = generatedPRD;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>PRD Generator</CardTitle>
          <CardDescription>
            Generate a comprehensive Product Requirements Document for your coding app
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="appName">App Name</Label>
              <Input
                id="appName"
                type="text"
                value={formData.appName}
                onChange={(e) => handleInputChange('appName', e.target.value)}
                placeholder="Enter your app name"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="appType">App Type</Label>
              <Select value={formData.appType} onValueChange={(value) => handleInputChange('appType', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select app type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mobile">Mobile App</SelectItem>
                  <SelectItem value="web">Web Application</SelectItem>
                  <SelectItem value="desktop">Desktop Application</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="targetAudience">Target Audience</Label>
            <Textarea
              id="targetAudience"
              value={formData.targetAudience}
              onChange={(e) => handleInputChange('targetAudience', e.target.value)}
              placeholder="Describe your target users, their needs, and demographics"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="coreFeatures">Core Features</Label>
            <Textarea
              id="coreFeatures"
              value={formData.coreFeatures}
              onChange={(e) => handleInputChange('coreFeatures', e.target.value)}
              placeholder="List the main features and functionality your app will provide"
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="techPreferences">Technology Preferences</Label>
            <Select value={formData.techPreferences} onValueChange={(value) => handleInputChange('techPreferences', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select preferred technology stack" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="react">React/Next.js</SelectItem>
                <SelectItem value="vue">Vue.js/Nuxt</SelectItem>
                <SelectItem value="angular">Angular</SelectItem>
                <SelectItem value="native">React Native/Flutter</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button 
            onClick={generatePRD}
            disabled={!isFormValid() || isLoading}
            className="w-full"
          >
            {isLoading ? 'Generating PRD...' : 'Generate PRD'}
          </Button>
        </CardContent>
      </Card>

      {generatedPRD && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Generated PRD</CardTitle>
              <CardDescription>
                Your comprehensive Product Requirements Document
              </CardDescription>
            </div>
            <Button variant="outline" onClick={copyToClipboard}>
              Copy to Clipboard
            </Button>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
              <pre className="whitespace-pre-wrap text-sm font-mono overflow-x-auto">
                {generatedPRD}
              </pre>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}