import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star,
  ChevronLeft,
  Share2,
  Heart,
  Users,
  Home,
  Bed,
  Bath,
  Wifi,
  Waves,
  Utensils,
  Wind,
  Car,
  Flame,
  Menu,
  Globe,
  User,
  CheckCircle2,
  AlertCircle,
  X
} from 'lucide-react';
import { mockListings } from '../data/mockListings';
import Logo from "../assets/bnb-logo.png";

const amenityIcons: Record<string, React.ReactNode> = {
  'WiFi': <Wifi className="w-6 h-6" />,
  'Pool': <Waves className="w-6 h-6" />,
  'Kitchen': <Utensils className="w-6 h-6" />,
  'Air conditioning': <Wind className="w-6 h-6" />,
  'Free parking': <Car className="w-6 h-6" />,
  'Fireplace': <Flame className="w-6 h-6" />,
  'Heating': <Flame className="w-6 h-6" />,
};

export default function DetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const listing = mockListings.find((l) => l.id === id);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [dateError, setDateError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  if (!listing) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="mb-2 text-2xl font-semibold">Property not found</h2>
          <Link to="/" className="text-rose-500 hover:underline">
            Back to listings
          </Link>
        </div>
      </div>
    );
  }

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    if (end <= start) return 0;
    const diffTime = end.getTime() - start.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const nights = calculateNights();
  const subtotal = nights * listing.price;
  const serviceFee = Math.round(subtotal * 0.14);
  const total = subtotal + serviceFee;

  const handleReserve = () => {
    if (!checkIn || !checkOut) {
      setDateError('Please select check-in and check-out dates');
      return;
    }
    if (nights <= 0) {
      setDateError('Check-out date must be after check-in date');
      return;
    }
    setDateError('');
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center">
              <img src={Logo} alt="Bnb Logo" className="w-12 h-12" />
              <span className="text-2xl font-bold font-manrope text-rose-500">
                airbnb
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <button className="hidden px-4 py-2 text-sm font-medium transition-colors rounded-full md:block hover:bg-gray-100">
                Become a Host
              </button>
              <button className="p-3 transition-colors rounded-full hover:bg-gray-100">
                <Globe className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 px-3 py-2 transition-shadow border border-gray-300 rounded-full hover:shadow-md">
                <Menu className="w-4 h-4" />
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 mb-6 text-gray-700 transition-colors hover:text-gray-900"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="font-medium">Back to listings</span>
        </button>

        <div className="mb-6">
          <h1 className="mb-2 text-3xl font-semibold">{listing.title}</h1>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-medium">{listing.rating}</span>
              <span className="text-gray-600">({listing.reviewCount} reviews)</span>
            </div>
            <span className="text-gray-600">{listing.location}</span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 mb-12 overflow-hidden rounded-xl h-96">
          <div className="col-span-4 row-span-2 md:col-span-2">
            <img
              src={listing.images[0]}
              alt={listing.title}
              className="object-cover w-full h-full transition-all cursor-pointer hover:brightness-95"
            />
          </div>
          {listing.images.slice(1, 5).map((image, index) => (
            <div key={index} className="hidden md:block">
              <img
                src={image}
                alt={`${listing.title} ${index + 2}`}
                className="object-cover w-full h-full transition-all cursor-pointer hover:brightness-95"
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-12 mb-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="pb-8 border-b border-gray-200">
              <h2 className="mb-4 text-2xl font-semibold">
                {listing.type} hosted by {listing.host.name}
              </h2>
              <div className="flex items-center gap-4 text-gray-700">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span>{listing.guests} guests</span>
                </div>
                <div className="flex items-center gap-2">
                  <Home className="w-5 h-5" />
                  <span>{listing.bedrooms} bedrooms</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bed className="w-5 h-5" />
                  <span>{listing.beds} beds</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bath className="w-5 h-5" />
                  <span>{listing.baths} baths</span>
                </div>
              </div>
            </div>

            <div className="py-8 border-b border-gray-200">
              <h3 className="mb-4 text-xl font-semibold">About this place</h3>
              <p className="leading-relaxed text-gray-700">{listing.description}</p>
            </div>

            <div className="py-8 border-b border-gray-200">
              <h3 className="mb-6 text-xl font-semibold">What this place offers</h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {listing.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="text-gray-700">
                      {amenityIcons[amenity] || <Star className="w-6 h-6" />}
                    </div>
                    <span className="text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="py-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={listing.host.avatar}
                  alt={listing.host.name}
                  className="object-cover w-16 h-16 rounded-full"
                />
                <div>
                  <h3 className="text-lg font-semibold">Hosted by {listing.host.name}</h3>
                  <p className="text-sm text-gray-600">Joined in {listing.host.joinedDate}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <div className="p-6 border border-gray-300 shadow-xl rounded-xl">
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-2xl font-semibold">${listing.price}</span>
                  <span className="text-gray-600">night</span>
                </div>

                <div className={`mb-4 overflow-hidden border rounded-lg ${dateError ? 'border-rose-500' : 'border-gray-300'}`}>
                  <div className="grid grid-cols-2">
                    <div className="p-3 border-b border-r border-gray-300">
                      <label className="block mb-1 text-xs font-semibold">CHECK-IN</label>
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => {
                          setCheckIn(e.target.value);
                          setDateError('');
                        }}
                        className="w-full text-sm focus:outline-none"
                      />
                    </div>
                    <div className="p-3 border-b border-gray-300">
                      <label className="block mb-1 text-xs font-semibold">CHECK-OUT</label>
                      <input
                        type="date"
                        value={checkOut}
                        min={checkIn || undefined}
                        onChange={(e) => {
                          setCheckOut(e.target.value);
                          setDateError('');
                        }}
                        className="w-full text-sm focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="p-3">
                    <label className="block mb-1 text-xs font-semibold">GUESTS</label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full text-sm focus:outline-none"
                    >
                      {Array.from({ length: listing.guests }, (_, i) => i + 1).map(num => (
                        <option key={num} value={num}>{num} guest{num > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {dateError && (
                  <p role="alert" className="flex items-center gap-1.5 mb-3 text-xs font-medium text-rose-600">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{dateError}</span>
                  </p>
                )}

                <button
                  onClick={handleReserve}
                  className="w-full py-3 mb-4 font-semibold text-white transition-colors rounded-lg bg-rose-500 hover:bg-rose-600"
                >
                  Reserve
                </button>

                <p className="mb-4 text-sm text-center text-gray-600">
                  You won't be charged yet
                </p>

                {nights > 0 && (
                  <div className="pt-4 space-y-3 border-t border-gray-200">
                    <div className="flex justify-between">
                      <span className="underline">${listing.price} x {nights} nights</span>
                      <span>${subtotal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="underline">Service fee</span>
                      <span>${serviceFee}</span>
                    </div>
                    <div className="flex justify-between pt-3 text-lg font-semibold border-t border-gray-200">
                      <span>Total</span>
                      <span>${total}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-4 mt-6">
                <button className="flex items-center gap-2 px-4 py-2 text-gray-700 transition-colors rounded-lg hover:bg-gray-100">
                  <Share2 className="w-4 h-4" />
                  <span className="text-sm font-medium">Share</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 text-gray-700 transition-colors rounded-lg hover:bg-gray-100">
                  <Heart className="w-4 h-4" />
                  <span className="text-sm font-medium">Save</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-modal-title"
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md p-6 bg-white shadow-2xl rounded-2xl"
          >
            <button
              onClick={() => setIsModalOpen(false)}
              aria-label="Close modal"
              className="absolute p-2 text-gray-500 transition-colors rounded-full top-4 right-4 hover:bg-gray-100 hover:text-gray-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h2 id="reservation-modal-title" className="text-xl font-semibold text-gray-900">
                  Reservation confirmed
                </h2>
                <p className="text-sm text-gray-500">Your stay has been booked</p>
              </div>
            </div>

            <div className="p-4 mb-6 space-y-3 text-sm border border-gray-200 rounded-xl bg-gray-50">
              <div>
                <span className="text-xs font-medium text-gray-500 uppercase">Property</span>
                <p className="font-semibold text-gray-900">{listing.title}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-gray-200">
                <div>
                  <span className="text-xs font-medium text-gray-500 uppercase">Check-in</span>
                  <p className="font-medium text-gray-900">{checkIn}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-gray-500 uppercase">Check-out</span>
                  <p className="font-medium text-gray-900">{checkOut}</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                <span className="text-gray-600">Guests</span>
                <span className="font-medium text-gray-900">
                  {guests} guest{guests > 1 ? 's' : ''}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 text-base font-semibold border-t border-gray-200">
                <span>Total</span>
                <span>${total}</span>
              </div>
            </div>

            <button
              onClick={() => setIsModalOpen(false)}
              className="w-full py-3 font-semibold text-white transition-colors rounded-lg bg-rose-500 hover:bg-rose-600"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}