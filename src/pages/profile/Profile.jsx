import { useMemo, useState } from 'react'
import ProfileHeader from './components/ProfileHeader'
import ProfileStats from './components/ProfileStats'
import PersonalDetails from './components/PersonalDetails'
import MembershipCard from './components/MembershipCard'
import ProfileFooter from './components/ProfileFooter'
import EditPersonalDetailsModal from './components/EditPersonalDetailsModal'
import ReviewsDetailModal from '../../components/ReviewsDetailModal'
import { useAuth } from '../../context/AuthContext'
import { useRequireAuth } from '../../hooks/useRequireAuth'
import {
  ProfileLoading,
  ProfileLoadError,
} from './components/ProfilePageStates'
import {
  getProfileFullName,
  mapUserToProfile,
} from './utils/profileMapper'
import { useUpdateProfileMutation } from '../../hooks/useProfileMutations'
import { showSuccessAlert } from '../../utils/toast'

const Profile = () => {
  const isAuthenticated = useRequireAuth()
  const {
    user,
    isLoadingUser,
    userError,
    refetchUser,
  } = useAuth()
  const updateProfileMutation = useUpdateProfileMutation()
  const [editOpen, setEditOpen] = useState(false)
  const [reviewsOpen, setReviewsOpen] = useState(false)
  const profile = useMemo(() => mapUserToProfile(user), [user])
  const fullName = getProfileFullName(profile)

  const handleSave = async (data) => {
    await updateProfileMutation.mutateAsync({
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      location: data.location,
      homeCourse: data.homeCourse,
      handicap: Number(data.handicap),
      about: data.about,
    })
    await refetchUser()
    await showSuccessAlert(
      'Your personal details have been saved.',
      'Profile updated',
    )
  }

  if (!isAuthenticated) return null

  if (isLoadingUser) return <ProfileLoading />

  if (userError || !user) {
    return (
      <ProfileLoadError
        error={userError}
        onRetry={() => refetchUser()}
      />
    )
  }

  return (
    <div className="flex min-h-[calc(100vh-4.5rem)] flex-col">
      <div className="mx-auto w-full container flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <ProfileHeader
          profile={profile}
          fullName={fullName}
          onEdit={() => setEditOpen(true)}
          onViewReviews={() => setReviewsOpen(true)}
        />
        <ProfileStats profile={profile} />

        <div className="mt-6 grid items-stretch gap-5 lg:grid-cols-2">
          <PersonalDetails profile={profile} />
          <div className="flex flex-col gap-5">
            <MembershipCard profile={profile} fullName={fullName} />
          </div>
        </div>
      </div>
      <ProfileFooter />

      <EditPersonalDetailsModal
        open={editOpen}
        profile={profile}
        onClose={() => setEditOpen(false)}
        onSave={handleSave}
      />

      <ReviewsDetailModal
        open={reviewsOpen}
        userId={profile.id}
        userName={fullName}
        onClose={() => setReviewsOpen(false)}
      />
    </div>
  )
}

export default Profile
