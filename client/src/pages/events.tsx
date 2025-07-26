import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Users, MapPin, Video } from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

interface Event {
  id: string;
  title: string;
  description: string;
  type: 'webinar' | 'workshop' | 'meetup';
  date: string;
  duration: number;
  timezone: string;
  maxAttendees: number;
  currentAttendees: number;
  speaker: {
    name: string;
    title: string;
    avatar: string;
  };
  topics: string[];
  calendlyUrl: string;
  isRegistered: boolean;
  meetingUrl?: string;
}

export default function Events() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const data = await apiRequest('GET', '/api/events');
      setEvents(data.events);
    } catch (error) {
      console.error('Error fetching events:', error);
      toast({
        title: "Error",
        description: "Failed to load events. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (eventId: string) => {
    setRegistering(eventId);
    try {
      const response = await apiRequest('POST', `/api/events/${eventId}/register`);
      
      if (response.calendlyUrl) {
        // Open Calendly in new window
        window.open(response.calendlyUrl, '_blank', 'width=800,height=700');
      }

      // Update local state
      setEvents(events.map(event => 
        event.id === eventId 
          ? { ...event, isRegistered: true, currentAttendees: event.currentAttendees + 1 }
          : event
      ));

      toast({
        title: "Registration Successful",
        description: "You've been registered for the event. Check your email for details.",
      });
    } catch (error) {
      console.error('Error registering for event:', error);
      toast({
        title: "Registration Failed",
        description: "Failed to register for event. Please try again.",
        variant: "destructive",
      });
    } finally {
      setRegistering(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short'
    });
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'webinar': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'workshop': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'meetup': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Community Events</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join our exclusive webinars, workshops, and community meetups. Learn from industry experts 
            and connect with fellow arbitrage traders.
          </p>
        </div>

        {/* Event Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">24</p>
                  <p className="text-sm text-muted-foreground">Upcoming Events</p>
                </div>
                <Calendar className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">1.2k</p>
                  <p className="text-sm text-muted-foreground">Total Attendees</p>
                </div>
                <Users className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">4.8</p>
                  <p className="text-sm text-muted-foreground">Average Rating</p>
                </div>
                <Video className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Events Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {events.map((event) => (
            <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <Badge className={getEventTypeColor(event.type)}>
                    {event.type.toUpperCase()}
                  </Badge>
                  <div className="text-right">
                    <p className="text-sm font-medium">{formatDate(event.date)}</p>
                    <p className="text-sm text-muted-foreground">{formatTime(event.date)}</p>
                  </div>
                </div>
                
                <CardTitle className="text-xl mb-2">{event.title}</CardTitle>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {event.description}
                </p>
              </CardHeader>
              
              <CardContent>
                {/* Speaker Info */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">
                      {event.speaker.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">{event.speaker.name}</p>
                    <p className="text-xs text-muted-foreground">{event.speaker.title}</p>
                  </div>
                </div>

                {/* Event Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{event.duration} minutes</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>{event.currentAttendees}/{event.maxAttendees} attendees</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>Online Event</span>
                  </div>
                </div>

                {/* Topics */}
                <div className="mb-4">
                  <p className="text-sm font-medium mb-2">Topics Covered:</p>
                  <div className="flex flex-wrap gap-2">
                    {event.topics.map((topic, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Registration Button */}
                <div className="flex gap-2">
                  {event.isRegistered ? (
                    <Button disabled className="flex-1">
                      ✓ Registered
                    </Button>
                  ) : (
                    <Button 
                      onClick={() => handleRegister(event.id)}
                      disabled={registering === event.id || event.currentAttendees >= event.maxAttendees}
                      className="flex-1"
                    >
                      {registering === event.id ? 'Registering...' : 'Register Now'}
                    </Button>
                  )}
                  
                  {event.meetingUrl && event.isRegistered && (
                    <Button 
                      variant="outline" 
                      onClick={() => window.open(event.meetingUrl, '_blank')}
                    >
                      <Video className="w-4 h-4 mr-2" />
                      Join
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Newsletter Signup */}
        <Card className="mt-12">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Never Miss an Event</h3>
            <p className="text-muted-foreground mb-6">
              Subscribe to our newsletter to get notified about upcoming webinars and exclusive events.
            </p>
            <div className="flex gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button>Subscribe</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
