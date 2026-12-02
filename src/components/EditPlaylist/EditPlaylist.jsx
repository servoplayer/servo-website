import { Navigate, useLocation } from 'react-router-dom';
import PlaylistForm from '../AddPlayList/PlaylistForm';

// Opened from the playlist list, which passes the playlist (and, for a
// protected one, the verified password) in the navigation state.
export default function EditPlaylist() {
  const { state } = useLocation();
  if (!state?.playlist || state.playlist.managed) return <Navigate to="/manageplaylist" replace />;
  return <PlaylistForm playlist={state.playlist} currentPassword={state.password ?? ''} />;
}
