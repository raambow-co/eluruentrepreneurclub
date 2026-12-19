import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  getFirestore,
  collection,
  addDoc,
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  getDocs,
  query,
  where,
  serverTimestamp,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyDGEdXtSGLwCfbfZN2AqBUCp_hF6n_CxgM',
  authDomain: 'eec-web-9dc10.firebaseapp.com',
  projectId: 'eec-web-9dc10',
  storageBucket: 'eec-web-9dc10.firebasestorage.app',
  messagingSenderId: '842420744931',
  appId: '1:842420744931:web:ccebeac027d9789d458bd6',
  measurementId: 'G-BFL7TGX1DD',
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });
export const db = getFirestore(app);

export type MemberRecognitionStatus = 'Visitor' | 'Pending' | 'Active' | 'Mentor';

function emailToDocId(email: string): string {
  return email.toLowerCase().replace(/[^a-z0-9]/g, '_');
}

export async function syncUserLogin(
  email: string,
  name: string,
  phone: string
): Promise<MemberRecognitionStatus> {
  try {
    const ref = doc(db, 'members', emailToDocId(email));
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      return (data.status as MemberRecognitionStatus) || 'Visitor';
    }
    await setDoc(ref, {
      name,
      email,
      phone,
      company: 'EEC Community',
      role: 'Member',
      source: 'Direct Website',
      status: 'Visitor',
      joinedDate: new Date().toISOString().slice(0, 10),
      eventsAttended: 0,
      notes: 'Signed in on EEC website.',
      updatedAt: serverTimestamp(),
    });
    return 'Visitor';
  } catch {
    return 'Visitor';
  }
}

export async function fetchMemberStatus(
  email: string
): Promise<MemberRecognitionStatus | null> {
  try {
    const ref = doc(db, 'members', emailToDocId(email));
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return (snap.data().status as MemberRecognitionStatus) || 'Visitor';
    }
    const q = query(collection(db, 'members'), where('email', '==', email));
    const qSnap = await getDocs(q);
    if (!qSnap.empty) {
      return (qSnap.docs[0].data().status as MemberRecognitionStatus) || 'Visitor';
    }
    return null;
  } catch {
    return null;
  }
}

export async function syncEventRegistration(
  email: string,
  name: string,
  phone: string,
  eventId: string,
  eventTitle: string,
  registered: boolean,
  totalRegisteredCount: number
): Promise<void> {
  try {
    const safeKey = `${emailToDocId(email)}__${eventId}`;
    const ref = doc(db, 'event_registrations', safeKey);
    if (registered) {
      await setDoc(ref, {
        email,
        name,
        phone,
        eventId,
        eventTitle,
        updatedAt: serverTimestamp(),
      });
    } else {
      await deleteDoc(ref);
    }

    // Update member record: if they were only a 'Visitor' and now registered, move to 'Pending' recognition
    const memberRef = doc(db, 'members', emailToDocId(email));
    const memberSnap = await getDoc(memberRef);
    if (memberSnap.exists()) {
      const currentStatus = memberSnap.data().status as MemberRecognitionStatus;
      const nextStatus: MemberRecognitionStatus =
        currentStatus === 'Active' || currentStatus === 'Mentor'
          ? currentStatus
          : totalRegisteredCount > 0
          ? 'Pending'
          : 'Visitor';
      await setDoc(
        memberRef,
        {
          eventsAttended: totalRegisteredCount,
          status: nextStatus,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    }
  } catch {
    // Keep local UI functional even if Firestore rules restrict unauthenticated writes
  }
}

export async function fetchUserRegistrations(email: string): Promise<string[]> {
  try {
    const q = query(
      collection(db, 'event_registrations'),
      where('email', '==', email)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data().eventId as string)
      .filter(Boolean);
  } catch {
    return [];
  }
}

export async function fetchPublishedEvents<T>(): Promise<(T & { id: string })[]> {
  try {
    const q = query(
      collection(db, 'events'),
      where('status', '==', 'Published')
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as T) }));
  } catch {
    return [];
  }
}

export async function submitToFirestore(
  collectionName: 'membership_inquiries' | 'call_bookings' | 'business_inquiries',
  payload: Record<string, unknown>
): Promise<void> {
  try {
    await addDoc(collection(db, collectionName), {
      ...payload,
      createdAt: serverTimestamp(),
    });
  } catch {
    // Graceful fallback if offline or Firestore rules are locked
  }
}
