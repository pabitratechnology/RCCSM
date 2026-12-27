export interface DepartmentSummary {
  id: string;
  name: string;
  slug: string;
  code: string;
  type: 'SCIENCE' | 'ARTS' | 'COMMERCE' | 'COMPUTER_APPLICATIONS' | 'ADMINISTRATIVE';
  isActive: boolean;
  hodName?: string | null;
  description?: string | null;
  _count?: {
    students?: number;
    faculty?: number;
    subjects?: number;
  };
}

export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
  departments: Array<{
    id: string;
    name: string;
    slug: string;
    code: string;
  }>;
}

export interface NoticeItem {
  id: string;
  title: string;
  content: string;
  scope: string;
  isPinned: boolean;
  publishedAt: string;
}

export interface CourseItem {
  id: string;
  name: string;
  code: string;
  level: string;
  durationYears: number;
  description?: string | null;
}
