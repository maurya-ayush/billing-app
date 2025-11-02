import React, { Fragment, useState, useEffect, useMemo, useCallback } from 'react'
import { Calendar, CalendarProps, momentLocalizer, Views } from 'react-big-calendar';
import moment from 'moment';
import 'moment-timezone';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { start } from 'repl';
import { title } from 'process';

const localizer = momentLocalizer(moment);

const events = [
  {
    start: new Date(2024, 6, 1), // July 1, 2024
    end: new Date(2024, 6, 1), // July 3, 2024
    title: "Event 1",
    data: {
      type: ""
    }
  },
  {
    start: new Date(2024, 6, 10), // July 10, 2024
    end: new Date(2024, 6, 10), // July 12, 2024
    title: "Event 2",
  },
  {
    start: new Date(2024, 6, 20), // July 20, 2024
    end: new Date(2024, 6, 20), // July 22, 2024
    title: "Event 3",
  },
]

const component = {
  event: (props: { event: { title: any; }; events: { title: string | number | bigint | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<React.AwaitedReactNode> | null | undefined; }; }) => {

    const eventType = props.event.title; 

    return (
      <Fragment>
        <div>{props?.events?.title}</div>
      </Fragment>
    );
  }
}

const SimpleCalendar = (props: Omit<CalendarProps, "localizer">) => {
  const [view, setView] = useState<Views>(Views.MONTH);
  const [date, setDate] = useState(new Date());
  return (
    <div className='w-full h-[50vh] md:h-[95vh]'>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        views={[Views.MONTH, Views.WEEK, Views.DAY, Views.AGENDA]}
        view={view} // Include the view prop
        date={date} // Include the date prop
        onView={(view) => setView(view)}
        onNavigate={(date) => {
            setDate(new Date(date));
        }}
        // components={component}
        {...props}
      />
    </div>
  );
};

export default SimpleCalendar;