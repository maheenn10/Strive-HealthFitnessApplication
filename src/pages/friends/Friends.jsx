import Header from "../../components/ui/Header";
import Navbar_Mobile from "../../components/ui/Navbar-mobile";
import { useState, useEffect } from "react";
import "./Friends.css";
import friendsData from "./friendsData.json"; //remove after db is made

//hopefully this works in supabase, uncomment when all done
/*
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,
  process.env.REACT_APP_SUPABASE_ANON_KEY
);

async function fetchFriendsFromSupabase(userId) {
  const { data, error } = await supabase
    .from("friends")
    .select("id, name, username, avatar, avatar_color, status")
    .eq("user_id", userId);

  if (error) throw error;

  const { data: pending, error: pendingErr } = await supabase
    .from("friend_requests")
    .select("id, name, username, avatar, avatar_color, mutual_friends")
    .eq("recipient_id", userId)
    .eq("status", "pending");

  if (pendingErr) throw pendingErr;

  return {
    friends: data,
    pendingRequests: pending,
  };
}
*/

function Friends() {
    const [showList, setShowList] = useState(false);
    const [showStreak, setShowStreak] = useState(false);
    const [streakFriends, setStreakFriends] = useState(
        friendsData.friends.slice(0, 4)
    );

    //friend list status bar
    const [search, setSearch] = useState("");
    const [friends, setFriends] = useState(friendsData.friends);
    const [pending, setPending] = useState(friendsData.pendingRequests);

    const onlineFriends = friends.filter((f) => f.status === "online");
    const offlineFriends = friends.filter((f) => f.status !== "online");
    const onlineCount = onlineFriends.length;
    const totalCount = friends.length;
    const pendingCount = pending.length;

    const filtered = (list) =>
        list.filter(
            (f) =>
                f.name.toLowerCase().includes(search.toLowerCase()) ||
                f.username.toLowerCase().includes(search.toLowerCase())
        );

    function handleAccept(id) {
        const req = pending.find((p) => p.id === id);
        if (req) {
            setFriends((prev) => [
                ...prev,
                {
                    id: req.id,
                    name: req.name,
                    username: req.username,
                    avatar: req.avatar,
                    avatarColor: req.avatarColor,
                    status: "offline",
                },
            ]);
            setPending((prev) => prev.filter((p) => p.id !== id));
        }
    }

    function handleDecline(id) {
        setPending((prev) => prev.filter((p) => p.id !== id));
    }

    function toggleStreak(friend) {
        const inStreak = streakFriends.some((f) => f.id === friend.id);
        if (inStreak) {
            setStreakFriends((prev) => prev.filter((f) => f.id !== friend.id));
        } else {
            setStreakFriends((prev) => [...prev, friend]);
        }
    }

    if (showStreak) {
        return (
            <div className="Friends">
                <div className="friends-page">
                    <div className="page-header">
                        <button className="back-btn" onClick={() => setShowStreak(false)} aria-label="Go back">
                            ‹
                        </button>
                        <div className="page-header-info">
                            <div className="page-title">Friend Streaks</div>
                            <div className="page-subtitle">{streakFriends.length} in your streak</div>
                        </div>
                    </div>

                    <div className="page-content">
                        <div className="section-label" style={{ padding: "14px 20px 8px" }}>Your Streak</div>
                        {streakFriends.length === 0 && (
                            <div className="streak-empty">No friends in your streak yet. Add some below!</div>
                        )}
                        {streakFriends.map((friend) => (
                            <div className="friend-row" key={friend.id}>
                                <div className="avatar" style={{ background: friend.avatarColor }}>
                                    {friend.avatar}
                                </div>
                                <div className="friend-info">
                                    <div className="friend-name">{friend.name}</div>
                                    <div className="friend-username">@{friend.username}</div>
                                </div>
                                <button className="streak-remove-btn" onClick={() => toggleStreak(friend)} aria-label="Remove from streak">
                                    −
                                </button>
                            </div>
                        ))}

                        <div className="section-label" style={{ padding: "18px 20px 8px" }}>Add Friends</div>
                        {friends.filter((f) => !streakFriends.some((s) => s.id === f.id)).map((friend) => (
                            <div className="friend-row" key={friend.id}>
                                <div className="avatar" style={{ background: friend.avatarColor }}>
                                    {friend.avatar}
                                </div>
                                <div className="friend-info">
                                    <div className="friend-name">{friend.name}</div>
                                    <div className="friend-username">@{friend.username}</div>
                                </div>
                                <button className="streak-add-btn" onClick={() => toggleStreak(friend)} aria-label="Add to streak">
                                    +
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
                <Navbar_Mobile />
            </div>
        );
    }

    if (showList) {
        return (
            <div className="Friends">
                <div className="friends-page">
                    <div className="page-header">
                        <button className="back-btn" onClick={() => setShowList(false)} aria-label="Go back">
                            ‹
                        </button>
                        <div className="page-header-info">
                            <div className="page-title">Friends</div>
                            <div className="page-subtitle">{totalCount} friends · {onlineCount} online</div>
                        </div>
                        <button className="add-friend-btn" aria-label="Add friend">+</button>
                    </div>

                    <div className="search-bar">
                        <span className="search-icon">⌕</span>
                        <input
                            className="search-input"
                            type="text"
                            placeholder="Search friends..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="page-content">
                        {pending.length > 0 && (
                            <div className="list-section">
                                <div className="section-label">Pending · {pending.length}</div>
                                {pending.map((req) => (
                                    <div className="pending-row" key={req.id}>
                                        <div className="avatar" style={{ background: req.avatarColor }}>{req.avatar}</div>
                                        <div className="pending-info">
                                            <div className="pending-name">{req.name}</div>
                                            <div className="pending-mutual">{req.mutualFriends} mutual friends</div>
                                        </div>
                                        <div className="pending-actions">
                                            <button className="accept-btn" onClick={() => handleAccept(req.id)}>Accept</button>
                                            <button className="decline-btn" onClick={() => handleDecline(req.id)}>✕</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {filtered(onlineFriends).length > 0 && (
                            <div className="list-section">
                                <div className="section-label">Online · {filtered(onlineFriends).length}</div>
                                {filtered(onlineFriends).map((friend) => (
                                    <div className="friend-row" key={friend.id}>
                                        <div className="avatar" style={{ background: friend.avatarColor }}>
                                            {friend.avatar}
                                            <span className="avatar-status online" />
                                        </div>
                                        <div className="friend-info">
                                            <div className="friend-name">{friend.name}</div>
                                            <div className="friend-username">@{friend.username}</div>
                                        </div>
                                        <button className="friend-action-btn" aria-label="Message">✉</button>
                                    </div>
                                ))}
                            </div>
                        )}

                        {filtered(offlineFriends).length > 0 && (
                            <div className="list-section">
                                <div className="section-label">All Friends · {filtered(offlineFriends).length}</div>
                                {filtered(offlineFriends).map((friend) => (
                                    <div className="friend-row" key={friend.id}>
                                        <div className="avatar" style={{ background: friend.avatarColor }}>
                                            {friend.avatar}
                                            <span className="avatar-status" />
                                        </div>
                                        <div className="friend-info">
                                            <div className="friend-name">{friend.name}</div>
                                            <div className="friend-username">@{friend.username}</div>
                                        </div>
                                        <button className="friend-action-btn" aria-label="Message">✉</button>
                                    </div>
                                ))}
                            </div>
                        )}

                        {search && filtered(onlineFriends).length === 0 && filtered(offlineFriends).length === 0 && (
                            <div className="loading-state">
                                <span>No friends match "{search}"</span>
                            </div>
                        )}
                    </div>
                </div>
                <Navbar_Mobile />
            </div>
        );
    }

    return (
        <div className="Friends">
            <Header title="Friends" />
            <div className="friends-content">
                <div className="friends-list">
                    <div className="friends-widget" onClick={() => setShowList(true)} role="button" tabIndex={0}
                        onKeyDown={(e) => e.key === "Enter" && setShowList(true)}
                        aria-label="Open friends list"
                    >
                        <div className="widget-header">
                            <span className="widget-title">Friends</span>
                            <div className="widget-arrow">›</div>
                        </div>

                        <div className="widget-stats">
                            {/* Online */}
                            <div className="widget-stat">
                                <span className="stat-value online-val">{onlineCount}</span>
                                <span className="stat-label">Online</span>
                            </div>

                            {/* Total Friends */}
                            <div className="widget-stat">
                                <span className="stat-value">{totalCount}</span>
                                <span className="stat-label">Friends</span>
                            </div>

                            {/* Pending */}
                            <div className="widget-stat">
                                {pendingCount > 0 && <div className="stat-badge pending-badge" />}
                                <span className="stat-value pending-val">{pendingCount}</span>
                                <span className="stat-label">Pending</span>
                            </div>
                        </div>
                    </div>
                </div>
                <button className="add friends"></button>
                <div className="friends-overview">
                    <p>Overview</p>
                </div>
                <div className="friends-streak">
                    <p>Friend Streak</p>
                    <div className="streak-row">
                        {streakFriends.map((friend) => (
                            <div className="streak-avatar-item" key={friend.id}>
                                <div className="streak-avatar" style={{ background: friend.avatarColor }}>
                                    {friend.avatar}
                                </div>
                                <span className="streak-name">{friend.name.split(" ")[0]}</span>
                            </div>
                        ))}
                        <button className="streak-edit-btn" onClick={() => setShowStreak(true)} aria-label="Edit streak">
                            <span className="streak-edit-icon">＋</span>
                        </button>
                    </div>
                </div>
                <div className="friends-achievement">
                    <p>Achievements</p>
                </div>
                <div className="friends-leaderboard">
                    <p>Leaderboard</p>
                </div>
            </div>
            <Navbar_Mobile />
        </div>
    );
}
export default Friends;