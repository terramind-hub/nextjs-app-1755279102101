import PRDGenerator from '@/components/PRDGenerator';
import SamplePRDs from '@/components/SamplePRDs';

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            PRD Generator
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Create comprehensive Product Requirements Documents for your coding applications. 
            Generate detailed specifications with intelligent assumptions for target users, 
            tech stack, features, and success metrics.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* PRD Generator */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Generate New PRD
            </h2>
            <PRDGenerator />
          </div>

          {/* Sample PRDs */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Sample PRDs
            </h2>
            <SamplePRDs />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-500 dark:text-gray-400">
          <p>Built with Terramind</p>
        </footer>
      </div>
    </div>
  );
}