package com.coachingCompany.audit.model;

import java.util.Map;

public record DayData(String dayName, Map<String, PeriodData> periods, String comment) {}
