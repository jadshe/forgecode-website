import React, {useEffect, useState, useRef} from "react"
import LinkButton from "../shared/LinkButton"
import {pageLinks} from "@site/src/constants/routes"
import {Theme} from "@site/src/constants"
import {analyticsHandler} from "@site/src/utils"

const BlogCTA: React.FC = () => {
  const [topOffset, setTopOffset] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return
      
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      const containerRect = containerRef.current.getBoundingClientRect()
      const containerTop = containerRect.top + scrollTop
      
      // Find the blog content container to determine boundaries
      const blogContent = document.querySelector('.blogPage-container') || 
                          document.querySelector('[class*="BlogListPage"]') as HTMLElement
      
      // Find load more button by text content
      const buttons = document.querySelectorAll('button')
      let loadMoreButton: Element | null = null
      for (const button of buttons) {
        if (button.textContent?.toLowerCase().includes('load more')) {
          loadMoreButton = button
          break
        }
      }
      
      // Fallback to class-based selector
      if (!loadMoreButton) {
        loadMoreButton = document.querySelector('[class*="LoadMore"]')
      }
      
      let maxScroll = document.documentElement.scrollHeight - window.innerHeight - 400
      
      // If we can find the load more button or blog content end, use that as boundary
      if (loadMoreButton) {
        const loadMoreRect = loadMoreButton.getBoundingClientRect()
        maxScroll = Math.min(maxScroll, loadMoreRect.top + scrollTop - 500)
      } else if (blogContent) {
        const blogRect = blogContent.getBoundingClientRect()
        maxScroll = Math.min(maxScroll, blogRect.bottom + scrollTop - 500)
      }
      
      // Calculate the top position to keep CTA in same screen position
      const targetTop = Math.min(scrollTop + 80, maxScroll)
      setTopOffset(Math.max(targetTop, containerTop))
    }

    window.addEventListener('scroll', handleScroll, {passive: true})
    handleScroll() // Initial calculation
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div ref={containerRef} className="relative">
      <div 
        className="absolute bg-white/95 dark:bg-black/95 backdrop-blur-md border border-[#dbdbdb]/50 dark:border-[#4b4b4b]/50 rounded-xl p-6 shadow-2xl min-h-[380px] flex flex-col justify-between w-60 z-50 transition-all duration-200 ease-out"
        style={{
          top: `${topOffset}px`,
          left: 0
        }}
      >
      <div className="space-y-5">
        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#30EDE6] dark:text-[#30EDE6] leading-tight">
            Enough reading.
            <br />
            Start building.
          </h3>
          
          <p className="text-[#737373] dark:text-[#A1A1A1] text-sm leading-relaxed">
            Run the command. Ship real code with AI that knows your stack.
          </p>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-xs text-[#737373] dark:text-[#A1A1A1]">
            <div className="w-1.5 h-1.5 bg-[#30EDE6] dark:bg-[#088C8C] rounded-full"></div>
            <span>Works with your existing tools</span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-[#737373] dark:text-[#A1A1A1]">
            <div className="w-1.5 h-1.5 bg-[#30EDE6] dark:bg-[#088C8C] rounded-full"></div>
            <span>Context-aware code generation</span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-[#737373] dark:text-[#A1A1A1]">
            <div className="w-1.5 h-1.5 bg-[#30EDE6] dark:bg-[#088C8C] rounded-full"></div>
            <span>Free to get started</span>
          </div>
        </div>
      </div>
      
      <div className="pt-3">
        <LinkButton
          title="Start free →"
          href={pageLinks.signup}
          theme={Theme.Tailcall}
          width="full"
          onClick={() => analyticsHandler("Blog CTA", "Click", "Start Free")}
          titleClassName="font-medium text-sm"
        />
      </div>
      </div>
    </div>
  )
}

export default BlogCTA