"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Star } from "lucide-react"
import { useState, useEffect } from "react"

const reviews = [
  {
    name: "Sarah Johnson",
    rating: 5,
    review:
      "Vimukthi delivered an exceptional full-stack application that exceeded all my expectations. His attention to detail and clean code practices are outstanding!",
    country: "🇺🇸",
    countryName: "United States",
  },
  {
    name: "Ahmed Hassan",
    rating: 5,
    review:
      "Professional, fast, and reliable. The React application he built for our startup is performing flawlessly. Highly recommended!",
    country: "🇦🇪",
    countryName: "UAE",
  },
  {
    name: "Emma Thompson",
    rating: 5,
    review:
      "Amazing work on our e-commerce platform. Vimukthi's expertise in Next.js and database optimization saved us weeks of development time.",
    country: "🇬🇧",
    countryName: "United Kingdom",
  },
  {
    name: "Carlos Rodriguez",
    rating: 5,
    review:
      "The best developer I've worked with on Fiverr. Clean code, excellent communication, and delivered ahead of schedule. Will definitely hire again!",
    country: "🇪🇸",
    countryName: "Spain",
  },
  {
    name: "Priya Sharma",
    rating: 5,
    review:
      "Vimukthi transformed our outdated website into a modern, responsive application. His full-stack skills are impressive and the results speak for themselves.",
    country: "🇮🇳",
    countryName: "India",
  },
  {
    name: "Michael Chen",
    rating: 5,
    review:
      "Outstanding developer! Built a complex dashboard with real-time features. The code quality and documentation were perfect. Truly professional work.",
    country: "🇨🇦",
    countryName: "Canada",
  },
]

export function ReviewsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="w-full max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <Carousel className="w-full">
        <CarouselContent className="-ml-2 md:-ml-4">
          {reviews.map((review, index) => (
            <CarouselItem key={index} className="pl-2 md:pl-4">
              <Card className="border-0 shadow-lg h-full">
                <CardContent className="p-4 sm:p-6 lg:p-8 h-full flex flex-col">
                  <div className="text-center space-y-3 sm:space-y-4 flex-1 flex flex-col">
                    <div className="flex justify-center mb-2 sm:mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 sm:w-5 sm:h-5 ${i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                        />
                      ))}
                    </div>
                    <blockquote className="text-sm sm:text-base lg:text-lg text-slate-600 dark:text-slate-300 italic leading-relaxed flex-1 flex items-center">
                      <span>"{review.review}"</span>
                    </blockquote>
                    <div className="flex items-center justify-center space-x-2 sm:space-x-3 pt-3 sm:pt-4 mt-auto">
                      <span className="text-xl sm:text-2xl">{review.country}</span>
                      <div className="text-left">
                        <div className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base">
                          {review.name}
                        </div>
                        <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                          {review.countryName}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-2 sm:left-4 hidden sm:flex" />
        <CarouselNext className="right-2 sm:right-4 hidden sm:flex" />
      </Carousel>

      {/* Mobile dots indicator */}
      <div className="flex justify-center mt-4 space-x-2 sm:hidden">
        {reviews.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === currentIndex % reviews.length ? "bg-slate-900 dark:bg-white" : "bg-slate-300 dark:bg-slate-600"
            }`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  )
}

export default function Component() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 py-8 sm:py-12 lg:py-16">
      <div className="container mx-auto">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-2 sm:mb-4">
            Client Reviews
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto px-4">
            See what our clients say about working with us
          </p>
        </div>
        <ReviewsCarousel />
      </div>
    </div>
  )
}
