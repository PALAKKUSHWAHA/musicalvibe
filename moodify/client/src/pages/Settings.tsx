import React, { useState } from 'react';

const Settings: React.FC = () => {
    const [preferences, setPreferences] = useState({
        mood: '',
        genre: '',
        notifications: true,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setPreferences(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Logic to save preferences
        console.log('Preferences saved:', preferences);
    };

    return (
        <div className="settings">
            <h2>User Settings</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="mood">Mood:</label>
                    <select name="mood" id="mood" value={preferences.mood} onChange={handleChange}>
                        <option value="">Select Mood</option>
                        <option value="happy">Happy</option>
                        <option value="sad">Sad</option>
                        <option value="relaxed">Relaxed</option>
                        <option value="energetic">Energetic</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="genre">Favorite Genre:</label>
                    <input type="text" name="genre" id="genre" value={preferences.genre} onChange={handleChange} />
                </div>
                <div>
                    <label>
                        <input type="checkbox" name="notifications" checked={preferences.notifications} onChange={() => setPreferences(prev => ({ ...prev, notifications: !prev.notifications }))} />
                        Enable Notifications
                    </label>
                </div>
                <button type="submit">Save Preferences</button>
            </form>
        </div>
    );
};

export default Settings;