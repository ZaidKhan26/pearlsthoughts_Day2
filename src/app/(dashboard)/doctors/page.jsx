'use client';

import { useState, useEffect } from 'react';
import { Search, MapPin, Star, Clock, DollarSign, ChevronRight, Filter } from 'lucide-react';
import styles from './doctors.module.css';

const specialties = ['All', 'Cardiologist', 'Dermatologist', 'Neurologist', 'Orthopedic', 'Pediatrician', 'Psychiatrist', 'Dentist', 'Ophthalmologist', 'General Physician'];

export default function DoctorsPage() {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [specialty, setSpecialty] = useState('All');

    useEffect(() => {
        fetchDoctors();
    }, [specialty]);

    const fetchDoctors = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (specialty !== 'All') params.set('specialty', specialty);
            if (search) params.set('search', search);
            const res = await fetch(`/api/doctors?${params}`);
            const data = await res.json();
            setDoctors(data.doctors);
        } catch (err) {
            console.error('Failed to fetch doctors:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchDoctors();
    };

    const filteredDoctors = search
        ? doctors.filter(
            (d) =>
                d.name.toLowerCase().includes(search.toLowerCase()) ||
                d.specialty.toLowerCase().includes(search.toLowerCase()) ||
                d.location.toLowerCase().includes(search.toLowerCase())
        )
        : doctors;

    return (
        <div className={styles.page}>
            {/* Header Section */}
            <div className={`${styles.header} animate-fade-in`}>
                <div className={styles.headerText}>
                    <h2>Find Your <span className={styles.accent}>Perfect Doctor</span></h2>
                    <p>Browse through our network of trusted specialists and book your appointment today</p>
                </div>

                {/* Search Bar */}
                <form onSubmit={handleSearch} className={styles.searchBar}>
                    <Search size={20} className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Search by name, specialty, or location..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className={styles.searchInput}
                    />
                    <button type="submit" className={styles.searchBtn}>
                        Search
                    </button>
                </form>
            </div>

            {/* Specialty Filter Chips */}
            <div className={`${styles.filters} animate-fade-in delay-1`}>
                <Filter size={18} className={styles.filterIcon} />
                <div className={styles.chips}>
                    {specialties.map((s) => (
                        <button
                            key={s}
                            className={`${styles.chip} ${specialty === s ? styles.chipActive : ''}`}
                            onClick={() => setSpecialty(s)}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            {/* Results Count */}
            <div className={`${styles.resultsInfo} animate-fade-in delay-2`}>
                <p><strong>{filteredDoctors.length}</strong> doctors found{specialty !== 'All' ? ` in ${specialty}` : ''}</p>
            </div>

            {/* Doctor Cards Grid */}
            {loading ? (
                <div className={styles.grid}>
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className={styles.skeleton}>
                            <div className={styles.skeletonAvatar}></div>
                            <div className={styles.skeletonLine}></div>
                            <div className={styles.skeletonLineShort}></div>
                            <div className={styles.skeletonLine}></div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className={styles.grid}>
                    {filteredDoctors.map((doctor, index) => (
                        <div
                            key={doctor.id}
                            className={`${styles.card} animate-fade-in-up`}
                            style={{ animationDelay: `${index * 0.08}s` }}
                        >
                            {/* Availability Badge */}
                            <div className={styles.cardTop}>
                                <span
                                    className={`${styles.availBadge} ${doctor.available ? styles.available : styles.unavailable
                                        }`}
                                >
                                    <span className={styles.dot}></span>
                                    {doctor.available ? 'Available' : 'Unavailable'}
                                </span>
                                <span className={styles.feeBadge}>
                                    <DollarSign size={14} />{doctor.fee}
                                </span>
                            </div>

                            {/* Doctor Info */}
                            <div className={styles.doctorInfo}>
                                <div className={styles.avatarWrapper}>
                                    <img
                                        src={doctor.avatar}
                                        alt={doctor.name}
                                        className={styles.avatar}
                                    />
                                    <div className={styles.avatarRing}></div>
                                </div>
                                <h3 className={styles.doctorName}>{doctor.name}</h3>
                                <span className={styles.specialty}>{doctor.specialty}</span>
                            </div>

                            {/* Stats */}
                            <div className={styles.stats}>
                                <div className={styles.statsItem}>
                                    <Star size={16} className={styles.starIcon} />
                                    <span className={styles.rating}>{doctor.rating}</span>
                                    <span className={styles.reviewCount}>({doctor.reviews})</span>
                                </div>
                                <div className={styles.statsDivider}></div>
                                <div className={styles.statsItem}>
                                    <Clock size={16} />
                                    <span>{doctor.experience}y exp</span>
                                </div>
                            </div>

                            {/* Location */}
                            <div className={styles.location}>
                                <MapPin size={14} />
                                <span>{doctor.location}</span>
                            </div>

                            {/* Next Slot */}
                            {doctor.available && (
                                <div className={styles.nextSlot}>
                                    <Clock size={14} />
                                    <span>Next: <strong>{doctor.nextSlot}</strong></span>
                                </div>
                            )}

                            {/* Book Button */}
                            <button
                                className={`${styles.bookBtn} ${!doctor.available ? styles.bookBtnDisabled : ''}`}
                                disabled={!doctor.available}
                            >
                                {doctor.available ? (
                                    <>
                                        Book Appointment <ChevronRight size={18} />
                                    </>
                                ) : (
                                    'Currently Unavailable'
                                )}
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {!loading && filteredDoctors.length === 0 && (
                <div className={`${styles.empty} animate-fade-in`}>
                    <Search size={48} className={styles.emptyIcon} />
                    <h3>No Doctors Found</h3>
                    <p>Try adjusting your search or filter criteria</p>
                </div>
            )}
        </div>
    );
}
