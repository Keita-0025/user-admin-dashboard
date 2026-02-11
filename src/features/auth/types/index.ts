// --- API レスポンスの型 ---

export type JsonPlaceholderUser = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
};

// --- useLogin フックの戻り値の型 ---

export type UseLoginReturn = {
  login: (id: string, email: string) => Promise<boolean>;
  error: string | null;
  resetError: () => void;
};
