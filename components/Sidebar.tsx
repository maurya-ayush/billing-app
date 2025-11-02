"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useRecoilState } from 'recoil';
import { sidebarOpen as sidebarOpenAtom } from '@/store/atoms/sidebar';

const Sidebar = () => {
  const [sidebarOpen, setSidebarOpen] = useRecoilState(sidebarOpenAtom);
  return (
    <div className="absolute z-20 h-full w-[300px] min-w-[300px] cursor-pointer self-start overflow-y-scroll bg-gray-50 dark:bg-gray-800 sm:sticky sm:top-[64px] sm:h-sidebar">
      <div className="flex">
        <div className="flex-grow p-4">
          <h1 className="text-2xl font-bold">Course Content</h1>
        </div>
        <div className="p-4">
          <button
            className="text-2xl"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            &times;
          </button>
        </div>
      </div>
      <Accordion type="single" collapsible className="w-full">
        {/* Render course content */}
        {/* {renderContent(fullCourseContent)} */}
      </Accordion>
    </div>
  )
}

export default Sidebar