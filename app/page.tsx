import {
  Shield,
  MapPin,
  Mic,
  Activity,
  AlertCircle,
  Users,
  Phone,
  Video,
  Brain,
  TrendingUp,
  Clock,
  Smartphone,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <span className="text-lg font-semibold">Visionary Vanguards</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              How It Works
            </a>
            <a href="#research" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Research
            </a>
            <Button size="sm">Get Started</Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-20 pb-16 md:pt-32 md:pb-24">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Badge variant="secondary" className="mb-2">
            <Brain className="mr-2 h-3 w-3" />
            AI-Powered Safety Technology
          </Badge>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
            Predictive Women Safety Alert & Risk Detection
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            An intelligent system that monitors real-time data to detect high-risk situations and automatically triggers
            emergency responses without manual input.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="text-base">
              Watch Demo
            </Button>
            <Button size="lg" variant="outline" className="text-base bg-transparent">
              View Presentation
            </Button>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <Card className="border-destructive/50">
            <CardContent className="p-8 space-y-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-6 w-6 text-destructive mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold mb-2">The Problem</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Women safety is a major concern due to increasing incidents of harassment, assault, and unsafe
                    public environments. Existing solutions depend on manual SOS actions which may not be possible
                    during panic or physical threat situations.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-primary/50">
            <CardContent className="p-8 space-y-4">
              <div className="flex items-start gap-3">
                <Shield className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold mb-2">Our Solution</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    An AI-powered system that continuously monitors GPS, audio cues, motion sensors, and environmental
                    conditions to predict risk early and respond automatically with emergency alerts and evidence
                    recording.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Core Features</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Multiple layers of protection working together to ensure your safety
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          <Card>
            <CardContent className="p-6 space-y-3">
              <MapPin className="h-8 w-8 text-primary" />
              <h3 className="font-semibold text-lg">GPS Monitoring</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Real-time location tracking with unsafe zone detection and heatmap visualization
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 space-y-3">
              <Mic className="h-8 w-8 text-primary" />
              <h3 className="font-semibold text-lg">Audio Analysis</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                AI-powered distress sound detection and voice-activated emergency triggers
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 space-y-3">
              <Activity className="h-8 w-8 text-primary" />
              <h3 className="font-semibold text-lg">Motion Sensors</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Sudden movement and fall detection with pattern recognition algorithms
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 space-y-3">
              <Video className="h-8 w-8 text-primary" />
              <h3 className="font-semibold text-lg">Evidence Recording</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Automatic audio/video recording starts when threat is detected
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our system uses multimodal sensor fusion to predict risks before they escalate
            </p>
          </div>
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Data Collection</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Collect real-time data from GPS (location & unsafe zones), microphone (distress sounds), and motion
                  sensors (sudden movement, fall detection)
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">AI Risk Analysis</h3>
                <p className="text-muted-foreground leading-relaxed">
                  AI model processes the data and generates a risk score by analyzing patterns and abnormal behaviors
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Automatic Response</h3>
                <p className="text-muted-foreground leading-relaxed">
                  If risk score crosses threshold: live location shared, audio/video recording starts, emergency
                  contacts and nearby helpers are notified
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                4
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Verification & Escalation</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Confirmatory calls are automatically placed. If user fails to respond within defined timeframe, system
                  alerts nearby registered volunteers and nearest police station
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Innovation & Feasibility */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-8 space-y-4">
                <TrendingUp className="h-10 w-10 text-accent" />
                <h3 className="text-2xl font-bold">Innovation</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Predictive risk detection vs manual SOS</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Multimodal sensor fusion</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Hands-free voice activation</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Unsafe zone heatmap visualization</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8 space-y-4">
                <Smartphone className="h-10 w-10 text-accent" />
                <h3 className="text-2xl font-bold">Feasibility</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Uses existing smartphone sensors</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Lightweight AI models</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Cross-platform (Android & iOS)</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Easy police & volunteer integration</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8 space-y-4">
                <Shield className="h-10 w-10 text-accent" />
                <h3 className="text-2xl font-bold">Patent Potential</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  "An AI-based system for predictive personal safety risk detection using multimodal sensor data"
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Research & Statistics */}
      <section id="research" className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Research & Evidence</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Data-driven insights supporting the need for predictive safety systems
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            <Card>
              <CardContent className="p-6 text-center space-y-2">
                <div className="text-4xl font-bold text-primary">1.52Cr+</div>
                <p className="text-sm text-muted-foreground">Downloads of safety apps in India</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center space-y-2">
                <div className="text-4xl font-bold text-primary">11.6L+</div>
                <p className="text-sm text-muted-foreground">SOS alerts generated</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center space-y-2">
                <div className="text-4xl font-bold text-destructive">89%</div>
                <p className="text-sm text-muted-foreground">Women unaware of digital safety apps</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center space-y-2">
                <div className="text-4xl font-bold text-destructive">15%</div>
                <p className="text-sm text-muted-foreground">Safety apps work offline</p>
              </CardContent>
            </Card>
          </div>
          <div className="mt-12 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-4">Key Findings</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="text-primary">•</span>
                    <span>NCRB crime data indicates rising crimes against women</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary">•</span>
                    <span>
                      Andhra Pradesh Shakti App recorded 34,192 FIRs from generated alerts (The Times of India)
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary">•</span>
                    <span>
                      Bhopal Survey revealed major awareness and adoption gap in safety apps (Free Press Journal)
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary">•</span>
                    <span>
                      Global analysis of 178 apps: ~74% offer SOS alerts, ~80% use GPS, but only ~15% work offline (JMIR
                      Formative)
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact & Applications */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Impact</h2>
              <div className="space-y-4">
                <Card>
                  <CardContent className="p-6">
                    <h4 className="font-semibold mb-2">Reduced Manual Dependency</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Automatic detection and response eliminates the need for manual SOS activation during critical
                      moments
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <h4 className="font-semibold mb-2">Faster Emergency Response</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Immediate alerts to contacts and authorities ensure rapid intervention
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <h4 className="font-semibold mb-2">Enhanced Confidence</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Users feel safer knowing AI is continuously monitoring their safety
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Applications</h2>
              <div className="space-y-4">
                <Card>
                  <CardContent className="p-6">
                    <Users className="h-6 w-6 text-primary mb-3" />
                    <h4 className="font-semibold mb-2">College Campuses</h4>
                    <p className="text-sm text-muted-foreground">Safe environment for students</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <Clock className="h-6 w-6 text-primary mb-3" />
                    <h4 className="font-semibold mb-2">Night Shifts</h4>
                    <p className="text-sm text-muted-foreground">Protection for late-hour workers</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <MapPin className="h-6 w-6 text-primary mb-3" />
                    <h4 className="font-semibold mb-2">Public Transport</h4>
                    <p className="text-sm text-muted-foreground">Safety during travel</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <Shield className="h-6 w-6 text-primary mb-3" />
                    <h4 className="font-semibold mb-2">Smart Cities</h4>
                    <p className="text-sm text-muted-foreground">Integration with city safety systems</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Future Scope */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Future Scope</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
              <Badge variant="secondary" className="p-4 text-sm justify-center">
                Smartwatch Integration
              </Badge>
              <Badge variant="secondary" className="p-4 text-sm justify-center">
                Police System Integration
              </Badge>
              <Badge variant="secondary" className="p-4 text-sm justify-center">
                Community Volunteer Network
              </Badge>
              <Badge variant="secondary" className="p-4 text-sm justify-center">
                Offline SOS via SMS
              </Badge>
              <Badge variant="secondary" className="p-4 text-sm justify-center">
                AI Model Improvement
              </Badge>
              <Badge variant="secondary" className="p-4 text-sm justify-center">
                Government Integration
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="max-w-4xl mx-auto bg-primary text-primary-foreground">
          <CardContent className="p-12 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-balance">Join Us in Making the World Safer</h2>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto text-balance">
              Be part of the revolution in women safety technology. Together, we can create a world where everyone feels
              secure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" variant="secondary" className="text-base">
                <Phone className="mr-2 h-4 w-4" />
                Contact Team
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
              >
                Download Presentation
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <span className="font-semibold">Visionary Vanguards</span>
            </div>
            <p className="text-sm text-muted-foreground">IDEATHON 2025 • Team Leader: Nishit Sharma</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
