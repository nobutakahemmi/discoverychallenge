'use client';

import React from 'react';
import Button from './Button';

export interface PricingTier {
  id: string;
  name: string;
  price: number;
  billingPeriod: string;
  description: string;
  features: string[];
  cta: string;
  featured: boolean;
  badge?: string;
}

interface PricingCardProps {
  tier: PricingTier;
}

export default function PricingCard({ tier }: PricingCardProps) {
  return (
    <div
      className={`relative rounded-2xl p-8 ${
        tier.featured
          ? 'bg-gradient-to-br from-primary-50 to-white border-2 border-primary-500 shadow-2xl scale-105'
          : 'bg-white border border-gray-200 shadow-lg'
      } transition-all duration-300 hover:shadow-2xl`}
    >
      {tier.badge && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
            {tier.badge}
          </span>
        </div>
      )}

      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
        <div className="mb-4">
          <span className="text-4xl font-bold text-gray-900">${tier.price.toLocaleString()}</span>
          <span className="text-gray-600">/{tier.billingPeriod}</span>
        </div>
        <p className="text-gray-600 text-sm">{tier.description}</p>
      </div>

      <ul className="space-y-4 mb-8">
        {tier.features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <svg
              className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="text-gray-700">{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        variant={tier.featured ? 'primary' : 'secondary'}
        className="w-full"
        href={`/signup?tier=${tier.id}`}
      >
        {tier.cta}
      </Button>
    </div>
  );
}
