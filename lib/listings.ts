// Sample listings so the page has something to show. Replace with your own stock (or load from a CMS).
// Add `photo: '/photos/xyz.jpg'` to a listing to show a real photo instead of the drawing.
export type PType = 'apartment' | 'villa' | 'plot' | 'office' | 'shop';
export type Deal = 'buy' | 'rent';
export type Listing = {
  id: string;
  type: PType;
  deal: Deal;
  title: string;
  area: string; // locality
  price: number; // ₹ total for buy, ₹ per month for rent
  size: number; // sq ft (sq yd for plots)
  beds?: number;
  baths?: number;
  status: string;
  photo?: string;
  seed: number;
  v?: 'A' | 'B' | 'C'; // which villa design the drawing shows
};

export const typeNames: Record<PType, string> = { apartment: 'Flats', villa: 'Villas', plot: 'Plots', office: 'Offices', shop: 'Shops' };

export const localities = ['Ring Road', 'Civil Lines', 'Lake View', 'Airport Road', 'Old City', 'Tech Park'];

export const listings: Listing[] = [
  { id: 'L101', type: 'villa', deal: 'buy', title: 'Villa C at Neem Court, park side', area: 'Ring Road', price: 36000000, size: 3870, beds: 5, baths: 6, status: 'Under construction', seed: 3, v: 'C' },
  { id: 'L102', type: 'apartment', deal: 'buy', title: '3 BHK on the 11th floor, lake facing', area: 'Lake View', price: 14500000, size: 1720, beds: 3, baths: 3, status: 'Ready to move', seed: 7 },
  { id: 'L103', type: 'plot', deal: 'buy', title: 'Corner plot in a gated layout', area: 'Airport Road', price: 9800000, size: 300, status: 'Approved layout', seed: 2 },
  { id: 'L104', type: 'office', deal: 'rent', title: 'Furnished office for 40 seats', area: 'Tech Park', price: 285000, size: 3200, status: 'Available now', seed: 5 },
  { id: 'L105', type: 'apartment', deal: 'rent', title: '2 BHK near the metro, semi-furnished', area: 'Civil Lines', price: 32000, size: 1150, beds: 2, baths: 2, status: 'Available 1 Jan', seed: 11 },
  { id: 'L106', type: 'villa', deal: 'buy', title: 'Villa A at Neem Court, courtyard plan', area: 'Ring Road', price: 24500000, size: 2840, beds: 4, baths: 5, status: 'Under construction', seed: 9, v: 'A' },
  { id: 'L107', type: 'shop', deal: 'buy', title: 'Ground floor shop on the main market road', area: 'Old City', price: 7200000, size: 420, status: 'Ready, leased till 2028', seed: 4 },
  { id: 'L108', type: 'apartment', deal: 'buy', title: '4 BHK penthouse with a private terrace', area: 'Lake View', price: 31000000, size: 3400, beds: 4, baths: 5, status: 'Ready to move', seed: 13 },
  { id: 'L109', type: 'villa', deal: 'rent', title: 'Furnished 4 BHK villa with a lawn', area: 'Civil Lines', price: 145000, size: 3600, beds: 4, baths: 4, status: 'Available now', seed: 6, v: 'B' },
  { id: 'L110', type: 'plot', deal: 'buy', title: 'Residential plot, 40 ft road, east facing', area: 'Ring Road', price: 12400000, size: 360, status: 'Registry ready', seed: 8 },
  { id: 'L111', type: 'office', deal: 'buy', title: 'Bare-shell office floor with two lifts', area: 'Tech Park', price: 52000000, size: 9800, status: 'Ready to move', seed: 10 },
  { id: 'L112', type: 'shop', deal: 'rent', title: 'Corner showroom with a glass front', area: 'Airport Road', price: 120000, size: 1600, status: 'Available now', seed: 12 },
];
