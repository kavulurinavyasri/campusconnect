export type Institution = {
  id: string;
  name: string;
};

export type LostAndFoundItem = {
  id: string;
  type: 'lost' | 'found';
  status: 'Lost' | 'Found' | 'Returned';
  itemName: string;
  description: string;
  imageUrl: string;
  finderName: string;
  finderRollNo: string;
  finderPhone: string;
  date: string;
};

export type Notice = {
    id: string;
    title: string;
    content: string;
    author: string;
    date: string;
    isPinned: boolean;
}
