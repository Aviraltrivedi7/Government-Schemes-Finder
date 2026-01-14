Deno.serve(async (req) => {
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Max-Age': '86400',
    };

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 200, headers: corsHeaders });
    }

    try {
        const { userProfile } = await req.json();

        if (!userProfile) {
            throw new Error('User profile is required');
        }

        // Fetch schemes data
        const schemesResponse = await fetch('https://ndiewwtwyhlpndxogrmz.supabase.co/storage/v1/object/public/schemes/schemes.json');
        let schemes = [];
        
        if (schemesResponse.ok) {
            schemes = await schemesResponse.json();
        } else {
            // Fallback to hardcoded schemes if fetch fails
            schemes = await getDefaultSchemes();
        }

        // Calculate eligibility scores for each scheme
        const matches = schemes.map(scheme => {
            const score = calculateEligibilityScore(userProfile, scheme);
            const tier = getTier(score);
            const matchFactors = getMatchFactors(userProfile, scheme);
            
            return {
                ...scheme,
                eligibility_score: score,
                eligibility_tier: tier,
                match_factors: matchFactors,
                priority_recommendation: score >= 85 ? 'high' : score >= 70 ? 'medium' : 'low'
            };
        });

        // Filter schemes with score >= 60 and sort by score
        const eligibleSchemes = matches
            .filter(m => m.eligibility_score >= 60)
            .sort((a, b) => b.eligibility_score - a.eligibility_score);

        // Get top 3 and additional 5
        const topMatches = eligibleSchemes.slice(0, 3);
        const additionalMatches = eligibleSchemes.slice(3, 8);

        return new Response(JSON.stringify({
            data: {
                top_matches: topMatches,
                additional_matches: additionalMatches,
                total_eligible: eligibleSchemes.length,
                summary: {
                    highly_eligible: matches.filter(m => m.eligibility_score >= 85).length,
                    well_eligible: matches.filter(m => m.eligibility_score >= 70 && m.eligibility_score < 85).length,
                    conditionally_eligible: matches.filter(m => m.eligibility_score >= 60 && m.eligibility_score < 70).length
                }
            }
        }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('Scheme matching error:', error);
        return new Response(JSON.stringify({
            error: {
                code: 'MATCHING_FAILED',
                message: error.message
            }
        }), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});

function calculateEligibilityScore(userProfile, scheme) {
    let score = 0;
    const weights = {
        age: 15,
        income: 15,
        caste: 20,
        occupation: 25,
        state: 10,
        special_status: 15
    };

    // Age eligibility
    if (scheme.eligibility.age_min && scheme.eligibility.age_max) {
        if (userProfile.age >= scheme.eligibility.age_min && userProfile.age <= scheme.eligibility.age_max) {
            score += weights.age;
        }
    } else {
        score += weights.age; // No age restriction
    }

    // Income eligibility
    if (scheme.eligibility.income_max) {
        if (userProfile.annual_income <= scheme.eligibility.income_max) {
            score += weights.income;
        } else if (userProfile.annual_income <= scheme.eligibility.income_max * 1.1) {
            score += weights.income * 0.7; // Within 10% tolerance
        }
    } else {
        score += weights.income; // No income restriction
    }

    // Caste category match
    if (scheme.eligibility.caste_categories) {
        if (scheme.eligibility.caste_categories.includes(userProfile.caste_category) || 
            scheme.eligibility.caste_categories.includes('all')) {
            score += weights.caste;
        }
    } else {
        score += weights.caste;
    }

    // Occupation match
    if (scheme.eligibility.occupations) {
        if (scheme.eligibility.occupations === 'all' || 
            scheme.eligibility.occupations.includes(userProfile.primary_occupation)) {
            score += weights.occupation;
        }
    } else {
        score += weights.occupation;
    }

    // State match
    if (scheme.eligibility.states === 'all' || 
        (Array.isArray(scheme.eligibility.states) && scheme.eligibility.states.includes(userProfile.state))) {
        score += weights.state;
    }

    // Special status bonuses
    if (scheme.eligibility.is_student && userProfile.is_student) {
        score += weights.special_status;
    }
    if (scheme.eligibility.is_farmer && userProfile.is_farmer) {
        score += weights.special_status;
    }
    if (scheme.eligibility.is_disabled && userProfile.is_disabled) {
        score += weights.special_status;
    }
    if (scheme.eligibility.gender && userProfile.gender === scheme.eligibility.gender) {
        score += 5; // Gender-specific bonus
    }

    return Math.min(100, Math.round(score));
}

function getTier(score) {
    if (score >= 85) return 'Tier 1 - Highly Eligible';
    if (score >= 70) return 'Tier 2 - Well Eligible';
    if (score >= 60) return 'Tier 3 - Conditionally Eligible';
    if (score >= 40) return 'Tier 4 - Potentially Eligible';
    return 'Tier 5 - Not Eligible';
}

function getMatchFactors(userProfile, scheme) {
    const factors = [];
    
    if (scheme.eligibility.age_min && scheme.eligibility.age_max) {
        if (userProfile.age >= scheme.eligibility.age_min && userProfile.age <= scheme.eligibility.age_max) {
            factors.push('age_match');
        }
    }
    
    if (scheme.eligibility.income_max && userProfile.annual_income <= scheme.eligibility.income_max) {
        factors.push('income_match');
    }
    
    if (scheme.eligibility.caste_categories && 
        scheme.eligibility.caste_categories.includes(userProfile.caste_category)) {
        factors.push('caste_match');
    }
    
    if (scheme.eligibility.occupations === 'all' || 
        (scheme.eligibility.occupations && scheme.eligibility.occupations.includes(userProfile.primary_occupation))) {
        factors.push('occupation_match');
    }
    
    if (scheme.eligibility.states === 'all' || 
        (Array.isArray(scheme.eligibility.states) && scheme.eligibility.states.includes(userProfile.state))) {
        factors.push('state_match');
    }

    if (scheme.eligibility.is_student && userProfile.is_student) {
        factors.push('student_status');
    }
    if (scheme.eligibility.is_farmer && userProfile.is_farmer) {
        factors.push('farmer_status');
    }
    if (scheme.eligibility.is_disabled && userProfile.is_disabled) {
        factors.push('disability_status');
    }
    
    return factors;
}

async function getDefaultSchemes() {
    // Fallback schemes data - will be replaced by fetched data
    return [];
}
