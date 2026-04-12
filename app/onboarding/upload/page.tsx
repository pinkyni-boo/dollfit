import { redirect } from 'next/navigation';

export default function OnboardingUploadPage() {
  redirect('/studio/use-photo?mode=doll-from-photo');
}

