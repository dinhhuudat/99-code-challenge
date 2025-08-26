import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import { Github, ExternalLink, Code, Palette, TestTube } from 'lucide-react'
import ReactIcon from '@/assets/react.svg?react'

interface FeatureCardProps {
  title: string
  description: string
  icon: React.ReactNode
  technologies: string[]
}

function FeatureCard({ title, description, icon, technologies }: FeatureCardProps) {
  return (
    <Card className="h-full hover:shadow-lg transition-shadow duration-200">
      <CardHeader>
        <div className="flex items-center space-x-2">
          {icon}
          <CardTitle className="text-lg">{title}</CardTitle>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export function ExampleCard() {
  const features = [
    {
      title: 'React + TypeScript',
      description: 'Modern React development with full TypeScript support for type safety and better developer experience.',
      icon: <ReactIcon className="w-6 h-6 text-blue-500" />,
      technologies: ['React 18', 'TypeScript', 'Vite']
    },
    {
      title: 'Styling & UI',
      description: 'Beautiful, responsive designs with Tailwind CSS and shadcn/ui component library.',
      icon: <Palette className="w-6 h-6 text-purple-500" />,
      technologies: ['Tailwind CSS', 'shadcn/ui', 'Responsive']
    },
    {
      title: 'Form Handling',
      description: 'Robust form management with React Hook Form and Zod validation for better UX.',
      icon: <Code className="w-6 h-6 text-green-500" />,
      technologies: ['React Hook Form', 'Zod', 'Validation']
    },
    {
      title: 'Testing & Quality',
      description: 'Comprehensive testing setup with React Testing Library and ESLint for code quality.',
      icon: <TestTube className="w-6 h-6 text-red-500" />,
      technologies: ['Testing Library', 'Vitest', 'ESLint']
    }
  ]

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          React Boilerplate
        </h1>
        <p className="text-xl text-gray-600 mb-6">
          A modern, production-ready React boilerplate with TypeScript, Tailwind CSS, and more.
        </p>
        <div className="flex justify-center space-x-4">
          <Button variant="default" className="flex items-center space-x-2">
            <Github className="w-4 h-4" />
            <span>View on GitHub</span>
          </Button>
          <Button variant="outline" className="flex items-center space-x-2">
            <ExternalLink className="w-4 h-4" />
            <span>Live Demo</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>

      <div className="mt-12 text-center">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Quick Start</CardTitle>
            <CardDescription>
              Get started with this boilerplate in just a few steps
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-left space-y-2">
              <div className="bg-gray-100 p-3 rounded-md font-mono text-sm">
                <div>npm install</div>
                <div>npm run dev</div>
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Or use Docker for containerized development:
              </p>
              <div className="bg-gray-100 p-3 rounded-md font-mono text-sm">
                <div>docker-compose up app-dev</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}