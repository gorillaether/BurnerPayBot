'use client';

// Define the type for a single event
type Event = {
  id: string;
  title: string;
  date: string; // This will be an ISO string
  location: string;
  description: string;
};

interface EventListProps {
  events: Event[];
}

// Helper function to format the date
function formatEventDate(isoDate: string) {
  const date = new Date(isoDate);
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(date);
}

export function EventList({ events }: EventListProps) {
  if (events.length === 0) {
    return (
      <div className="w-full max-w-4xl p-8 bg-slate-800/50 rounded-lg shadow-md border border-slate-700">
        <h2 className="text-3xl font-bold text-pink-500 border-b border-slate-700 pb-2 mb-4">Upcoming Events</h2>
        <p className="text-slate-400">This creator has no upcoming events scheduled.</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl p-8 bg-slate-800/50 rounded-lg shadow-md border border-slate-700">
      <h2 className="text-3xl font-bold text-pink-500 border-b border-slate-700 pb-2 mb-8">Upcoming Events</h2>
      <div className="space-y-6">
        {events.map((event) => (
          <div key={event.id} className="flex flex-col md:flex-row gap-4">
            {/* Date Block */}
            <div className="flex-shrink-0 text-center md:text-right">
              <p className="text-pink-500 font-bold text-lg">
                {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
              </p>
              <p className="text-white font-bold text-3xl">
                {new Date(event.date).toLocaleDateString('en-US', { day: '2-digit' })}
              </p>
            </div>
            
            {/* Event Details */}
            <div className="flex-grow bg-slate-700/50 p-4 rounded-lg border border-slate-600">
              <h3 className="text-xl font-semibold text-white">{event.title}</h3>
              <p className="text-sm text-slate-400 mt-1">
                {formatEventDate(event.date)}
              </p>
              {event.location && (
                <p className="text-sm text-white font-medium mt-2">
                  {event.location}
                </p>
              )}
              {event.description && (
                <p className="text-slate-300 mt-2">{event.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}