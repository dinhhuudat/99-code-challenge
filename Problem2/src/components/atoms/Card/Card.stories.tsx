import type { Meta, StoryObj } from '@storybook/react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './Card'
import { Button } from '../Button/Button'
import { MoreHorizontal, Heart, Share, Bookmark } from 'lucide-react'

const meta: Meta<typeof Card> = {
  title: 'Atoms/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    className: {
      control: { type: 'text' },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card description goes here</CardDescription>
      </CardHeader>
      <CardContent>
        <p>This is the main content of the card.</p>
      </CardContent>
      <CardFooter>
        <Button onClick={() => console.log('button-click')}>Action</Button>
      </CardFooter>
    </Card>
  ),
}

export const Simple: Story = {
  render: () => (
    <Card className="w-80">
      <CardContent>
        <p>A simple card with just content.</p>
      </CardContent>
    </Card>
  ),
}

export const WithoutFooter: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>No Footer Card</CardTitle>
        <CardDescription>This card doesn't have a footer</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Content without any footer actions.</p>
      </CardContent>
    </Card>
  ),
}

export const WithMultipleActions: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Multiple Actions</CardTitle>
        <CardDescription>Card with multiple action buttons</CardDescription>
      </CardHeader>
      <CardContent>
        <p>This card has multiple actions in the footer.</p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={() => console.log('cancel-click')}>Cancel</Button>
        <Button onClick={() => console.log('save-click')}>Save</Button>
      </CardFooter>
    </Card>
  ),
}

export const LongContent: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Long Content Example</CardTitle>
        <CardDescription>This card demonstrates how it handles longer content</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor 
          incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis 
          nostrud exercitation ullamco laboris.
        </p>
        <p>
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore 
          eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
        </p>
      </CardContent>
      <CardFooter>
        <Button onClick={() => console.log('read-more-click')}>Read More</Button>
      </CardFooter>
    </Card>
  ),
}

export const CustomStyling: Story = {
  render: () => (
    <Card className="w-80 border-blue-200 bg-blue-50">
      <CardHeader className="bg-blue-100">
        <CardTitle className="text-blue-800">Custom Styled Card</CardTitle>
        <CardDescription className="text-blue-600">With custom colors and styling</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-blue-700">This card has custom styling applied.</p>
      </CardContent>
      <CardFooter className="bg-blue-100">
        <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => console.log('custom-click')}>Custom Button</Button>
      </CardFooter>
    </Card>
  ),
}

export const HeaderOnly: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Header Only Card</CardTitle>
        <CardDescription>This card only has a header section</CardDescription>
      </CardHeader>
    </Card>
  ),
}

export const ProductCard: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>Wireless Headphones</CardTitle>
            <CardDescription>Premium noise-canceling headphones</CardDescription>
          </div>
          <MoreHorizontal className="h-4 w-4 text-gray-400" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="text-2xl font-bold">$299.99</div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">4.5/5 stars</span>
            <span className="text-sm text-gray-500">•</span>
            <span className="text-sm text-gray-500">128 reviews</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <div className="flex space-x-2">
          <Button variant="ghost" size="icon" onClick={() => console.log('heart-click')}>
            <Heart className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => console.log('share-click')}>
            <Share className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => console.log('bookmark-click')}>
            <Bookmark className="h-4 w-4" />
          </Button>
        </div>
        <Button onClick={() => console.log('add-to-cart')}>Add to Cart</Button>
      </CardFooter>
    </Card>
  ),
}

export const ArticleCard: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Getting Started with React</CardTitle>
        <CardDescription>Published on March 15, 2024 • 5 min read</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-600">
          Learn the fundamentals of React and start building modern web applications. 
          This comprehensive guide covers components, state management, and best practices.
        </p>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <div className="flex space-x-2">
          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">React</span>
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Tutorial</span>
        </div>
        <Button variant="outline" size="sm" onClick={() => console.log('read-article')}>Read Article</Button>
      </CardFooter>
    </Card>
  ),
}

export const CardGrid: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <Card key={i}>
          <CardHeader>
            <CardTitle>Card {i}</CardTitle>
            <CardDescription>Description for card {i}</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Content for card number {i}.</p>
          </CardContent>
          <CardFooter>
            <Button size="sm" onClick={() => console.log(`card-${i}-click`)}>Action {i}</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  ),
}