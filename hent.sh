#!/bin/bash
# Henter dagens nedsatte varer fra Salling Food Waste API og gemmer dem med tidsstempel.
cd "$(dirname "$0")"
export $(cat .env)
FIL="data-$(date +%Y-%m-%d_%H%M).json"
STATUS=$(curl -s -o "$FIL" -w "%{http_code}" -H "Authorization: Bearer $SALLING_TOKEN" "https://api.sallinggroup.com/v1/food-waste/?zip=2450")
echo "$(date) status=$STATUS fil=$FIL" >> hent.log
echo "Status: $STATUS · Gemt i $FIL"
