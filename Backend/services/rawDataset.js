const RAW_STUDENT_TEXT = `
STU100000	Student 1	DA-11	MERN Development	Hyderabad	B.Sc	Fresher	78.9	69	58.8	62.6	2
STU100001	Student 2	DA-15	Data Analytics	Delhi NCR	B.Tech	2+ years	77.6	28.1	35	76.1	1
STU100002	Student 3	DA-13	Data Analytics	Remote	M.Tech	0-1 years	65.7	64	70.4	46.1	3
STU100003	Student 4	DA-12	MERN Development	Hyderabad	B.Tech	1-2 years	44.5	61.1	76.1	66	2
STU100004	Student 5	DA-09	MERN Development	Jaipur	MCA	1-2 years	77.2	66.3	73.4	73	4
STU100005	Student 6	DA-09	Full Stack Development	Remote	MCA	Fresher	65.8	79.8	49.2	52.1	1
STU100006	Student 7	DA-08	Data Analytics	Kolkata	MCA	Fresher	41.6	60.4	57.7	53.8	2
STU100007	Student 8	DA-14	MERN Development	Kolkata	B.Tech	Fresher	75.7	66.4	51	40.6	0
STU100008	Student 9	DA-12	Data Analytics	Pune	B.Sc	0-1 years	83.8	72.4	99.7	46.8	1
STU100009	Student 10	DA-13	Full Stack Development	Kolkata	MCA	Fresher	54.9	74.7	55.6	28.4	2
STU100010	Student 11	DA-08	Full Stack Development	Jaipur	B.Sc	Fresher	61.4	72.8	100	75.1	2
STU100011	Student 12	DA-15	Data Analytics	Mumbai	M.Tech	0-1 years	72.5	56.2	50.8	19	2
STU100012	Student 13	DA-14	MERN Development	Bengaluru	MCA	Fresher	53.7	82.6	67.5	37.1	2
STU100013	Student 14	DA-10	MERN Development	Bengaluru	B.Tech	1-2 years	64.8	70.9	66	65.9	3
STU100014	Student 15	DA-10	Data Analytics	Delhi NCR	B.Tech	0-1 years	70.4	42	65.2	57.4	1
STU100015	Student 16	DA-10	MERN Development	Hyderabad	B.Sc	Fresher	79	53.2	79.6	56.8	2
STU100016	Student 17	DA-11	Data Analytics	Kolkata	MCA	2+ years	66.8	66.1	58.5	72.2	1
STU100017	Student 18	DA-12	MERN Development	Pune	B.Tech	Fresher	74.9	73.3	90.8	54.5	0
STU100018	Student 19	DA-11	Data Analytics	Delhi NCR	B.Tech	Fresher	63.9	79.3	54.4	65.1	3
STU100019	Student 20	DA-10	Data Analytics	Ahmedabad	B.Tech	1-2 years	69.2	91.7	52.1	66.8	0
STU100020	Student 21	DA-13	Data Analytics	Hyderabad	B.Sc	0-1 years	72.4	66.6	49.3	64.8	0
STU100021	Student 22	DA-09	MERN Development	Jaipur	B.Sc	Fresher	30	68.7	49.8	54.6	2
STU100022	Student 23	DA-10	MERN Development	Bengaluru	BCA	Fresher	56.9	50.8	79	65	1
STU100023	Student 24	DA-11	Full Stack Development	Pune	B.Tech	2+ years	84	70.8	68.7	88.7	4
STU100024	Student 25	DA-12	Data Analytics	Delhi NCR	BCA	Fresher	36.6	73	76.9	63.4	2
STU100025	Student 26	DA-14	Data Analytics	Chennai	MCA	Fresher	72.9	80.4	38.4	48.8	0
STU100026	Student 27	DA-10	MERN Development	Bengaluru	B.Tech	0-1 years	87.8	80.3	77.1	79.7	3
STU100027	Student 28	DA-12	MERN Development	Jaipur	B.Tech	Fresher	84.1	72	95.9	95.9	2
STU100028	Student 29	DA-12	Data Analytics	Hyderabad	B.Sc	Fresher	79.5	73	64.4	46.6	3
STU100029	Student 30	DA-08	Data Analytics	Mumbai	M.Tech	Fresher	93	70.8	50.4	78.6	6
STU100030	Student 31	DA-12	MERN Development	Chennai	B.Tech	2+ years	85.3	66.3	54.7	45.2	1
STU100031	Student 32	DA-09	Data Analytics	Jaipur	B.Com	Fresher	61.2	72.9	49.9	84.1	1
STU100032	Student 33	DA-08	MERN Development	Pune	B.Tech	Fresher	77.8	61.4	49.7	61.3	1
STU100033	Student 34	DA-15	MERN Development	Ahmedabad	B.Tech	1-2 years	46.2	50.7	89.7	94.3	2
STU100034	Student 35	DA-15	MERN Development	Mumbai	BCA	Fresher	81.6	57	100	63.2	4
STU100035	Student 36	DA-14	MERN Development	Jaipur	MCA	Fresher	65.9	70.4	60.6	88.7	2
STU100036	Student 37	DA-11	Data Analytics	Delhi NCR	BCA	Fresher	83.2	74.9	63.6	53.7	4
STU100037	Student 38	DA-09	MERN Development	Ahmedabad	B.Sc	0-1 years	71.1	81.5	60.7	38.5	0
STU100038	Student 39	DA-13	MERN Development	Jaipur	B.Tech	Fresher	82	98	39.5	64.7	3
STU100039	Student 40	DA-11	Data Analytics	Mumbai	BCA	Fresher	69.2	73.4	57.2	89.2	3
STU100040	Student 41	DA-09	MERN Development	Pune	B.Tech	Fresher	63.2	54	62.9	60.8	1
STU100041	Student 42	DA-12	Data Analytics	Bengaluru	BCA	Fresher	71.6	61.2	27.3	97	2
STU100042	Student 43	DA-08	MERN Development	Mumbai	BCA	2+ years	44	84.9	38.8	67.6	5
STU100043	Student 44	DA-15	Data Analytics	Mumbai	MCA	Fresher	65.5	81.3	76	100	2
STU100044	Student 45	DA-10	MERN Development	Delhi NCR	B.Sc	0-1 years	60.3	72.5	77.4	61.5	0
STU100045	Student 46	DA-13	Data Analytics	Remote	B.Sc	0-1 years	46.3	53.1	71.8	79.6	4
STU100046	Student 47	DA-11	Data Analytics	Remote	BCA	0-1 years	56.5	78.2	58.5	79.8	1
STU100047	Student 48	DA-12	Full Stack Development	Jaipur	Other	Fresher	47.5	67.6	53.6	57.6	1
STU100048	Student 49	DA-12	MERN Development	Pune	MCA	Fresher	43.9	71.6	52.9	76.8	1
STU100049	Student 50	DA-10	Data Analytics	Remote	MCA	2+ years	58.4	97.1	60.3	63.2	2
STU100050	Student 51	DA-15	Data Analytics	Ahmedabad	B.Sc	Fresher	74.6	63.6	44.4	84.4	5
STU100051	Student 52	DA-14	Data Analytics	Pune	BCA	0-1 years	44.5	43	72.9	69.6	0
STU100052	Student 53	DA-15	MERN Development	Delhi NCR	B.Tech	Fresher	66.3	79.2	79.1	48	2
STU100053	Student 54	DA-15	MERN Development	Chennai	MCA	Fresher	70	52.2	85.3	61.2	0
STU100054	Student 55	DA-12	MERN Development	Ahmedabad	B.Tech	Fresher	65.3	45.2	89.1	54.7	2
STU100055	Student 56	DA-15	MERN Development	Remote	B.Tech	Fresher	79.6	78.5	20	56.8	1
STU100056	Student 57	DA-09	MERN Development	Hyderabad	MCA	2+ years	98	69	85.6	50.6	5
STU100057	Student 58	DA-10	Data Analytics	Hyderabad	B.Tech	1-2 years	91.8	58.9	70	44.3	3
STU100058	Student 59	DA-08	Data Analytics	Hyderabad	B.Com	1-2 years	57.4	72.9	49.2	55.4	1
STU100059	Student 60	DA-11	MERN Development	Mumbai	MCA	0-1 years	52.5	82.4	54.4	90.4	3
STU100060	Student 61	DA-11	Full Stack Development	Chennai	B.Sc	Fresher	60	90.7	58.6	53.1	1
STU100061	Student 62	DA-10	MERN Development	Pune	B.Tech	Fresher	74.8	77.2	47.5	79.9	2
STU100062	Student 63	DA-14	MERN Development	Pune	B.Sc	0-1 years	67.6	55.4	59.7	84.4	2
STU100063	Student 64	DA-11	MERN Development	Hyderabad	BCA	Fresher	67.7	46.1	58.8	64.8	2
STU100064	Student 65	DA-10	Full Stack Development	Chennai	B.Tech	1-2 years	68.5	79	39.9	84.9	1
STU100065	Student 66	DA-12	Data Analytics	Bengaluru	B.Com	0-1 years	68.2	59.7	69.5	39.7	2
STU100066	Student 67	DA-09	Data Analytics	Ahmedabad	B.Tech	0-1 years	71	53.8	84.7	40.4	3
STU100067	Student 68	DA-14	Full Stack Development	Remote	MCA	0-1 years	81.1	72.4	61	85.4	4
STU100068	Student 69	DA-08	MERN Development	Delhi NCR	M.Tech	1-2 years	72.2	63.3	67.4	66.3	3
STU100069	Student 70	DA-15	Data Analytics	Hyderabad	Other	Fresher	50.6	67.3	57.2	91.5	0
STU100070	Student 71	DA-14	Data Analytics	Chennai	B.Sc	Fresher	80.9	65.5	74	34.3	2
STU100071	Student 72	DA-10	Data Analytics	Mumbai	B.Sc	Fresher	83.4	87.5	79.7	87.7	4
STU100072	Student 73	DA-08	Data Analytics	Pune	B.Com	Fresher	64.8	80.9	59.6	67.5	0
STU100073	Student 74	DA-14	Full Stack Development	Pune	M.Tech	2+ years	71.6	57.3	59.8	53.7	2
STU100074	Student 75	DA-13	Data Analytics	Mumbai	MCA	Fresher	60	66.9	77.9	82	3
STU100075	Student 76	DA-13	MERN Development	Delhi NCR	MCA	1-2 years	55.4	73.5	62.4	35.5	1
STU100076	Student 77	DA-14	Data Analytics	Mumbai	BCA	Fresher	57.2	57.6	33.1	41.2	4
STU100077	Student 78	DA-08	MERN Development	Hyderabad	B.Tech	Fresher	58.2	83.5	61.5	73.4	5
STU100078	Student 79	DA-11	Data Analytics	Bengaluru	B.Tech	Fresher	88.6	50.7	64.5	23.4	1
STU100079	Student 80	DA-09	MERN Development	Mumbai	B.Sc	0-1 years	65.9	77.9	54	68.2	2
STU100080	Student 81	DA-14	MERN Development	Bengaluru	BCA	0-1 years	54.7	80	64.1	89.4	3
STU100081	Student 82	DA-13	MERN Development	Pune	B.Sc	Fresher	63.4	74.6	82.2	73.4	2
STU100082	Student 83	DA-11	Data Analytics	Jaipur	B.Sc	0-1 years	77	91.8	53.9	60.8	3
STU100083	Student 84	DA-08	Data Analytics	Jaipur	BCA	Fresher	88.8	49.2	55.4	64.1	1
STU100084	Student 85	DA-11	Data Analytics	Ahmedabad	B.Tech	0-1 years	75.1	63.8	68.9	39.8	3
STU100085	Student 86	DA-11	Data Analytics	Bengaluru	MCA	Fresher	66.6	45.2	66.9	36.1	1
STU100086	Student 87	DA-13	MERN Development	Delhi NCR	B.Com	0-1 years	92.9	72.6	60.8	62	2
STU100087	Student 88	DA-13	MERN Development	Chennai	MCA	Fresher	63.7	63.4	50.3	39.8	1
STU100088	Student 89	DA-14	MERN Development	Kolkata	B.Tech	Fresher	62.8	98	54.6	47.8	3
STU100089	Student 90	DA-12	MERN Development	Mumbai	B.Sc	1-2 years	49.7	82.1	100	40.9	3
STU100090	Student 91	DA-09	Data Analytics	Kolkata	M.Tech	Fresher	57.8	76.8	45.9	82.5	3
STU100091	Student 92	DA-13	Data Analytics	Remote	B.Sc	1-2 years	49.6	85	54.6	67.1	1
STU100092	Student 93	DA-14	Data Analytics	Jaipur	BCA	Fresher	47.4	58.4	72.4	85.3	4
STU100093	Student 94	DA-12	MERN Development	Remote	B.Tech	0-1 years	65.8	74.8	100	23.1	0
STU100094	Student 95	DA-14	MERN Development	Chennai	B.Tech	Fresher	59.6	39.5	64.7	57.4	4
STU100095	Student 96	DA-12	Data Analytics	Delhi NCR	B.Tech	Fresher	85.1	57.4	68.9	86.4	3
STU100096	Student 97	DA-12	Data Analytics	Bengaluru	B.Tech	1-2 years	71.6	78.8	45.6	89.7	2
STU100097	Student 98	DA-11	MERN Development	Mumbai	B.Sc	Fresher	77.4	90.9	48.4	44.7	0
STU100098	Student 99	DA-08	MERN Development	Remote	BCA	Fresher	74.1	94.9	66.8	56	3
STU100099	Student 100	DA-09	MERN Development	Remote	MCA	Fresher	50.8	64.3	75.3	51.7	3
STU100100	Student 101	DA-08	Data Analytics	Remote	B.Tech	1-2 years	64	77.3	55.3	53.5	2
STU100101	Student 102	DA-13	Data Analytics	Delhi NCR	BCA	Fresher	73.3	65.1	52.7	73.1	3
STU100102	Student 103	DA-11	Full Stack Development	Mumbai	MCA	0-1 years	40.9	59.4	40.9	37.4	4
STU100103	Student 104	DA-12	MERN Development	Delhi NCR	Other	0-1 years	40.5	98	80.5	79.2	2
STU100104	Student 105	DA-15	Data Analytics	Ahmedabad	B.Tech	Fresher	69.8	55.7	71.7	31.6	4
STU100105	Student 106	DA-10	MERN Development	Pune	B.Tech	Fresher	63.3	63.7	80.7	64.4	1
STU100106	Student 107	DA-11	MERN Development	Pune	BCA	Fresher	25	84.3	65.7	93.9	2
STU100107	Student 108	DA-13	Data Analytics	Remote	MCA	0-1 years	40.1	40.8	78.1	70.6	0
STU100108	Student 109	DA-10	Data Analytics	Kolkata	Other	Fresher	52.3	54.2	58.6	76.8	2
STU100109	Student 110	DA-08	Data Analytics	Hyderabad	B.Sc	Fresher	74.5	59.6	55.6	42.8	0
STU100110	Student 111	DA-10	Data Analytics	Ahmedabad	M.Tech	0-1 years	59.5	63.2	58.5	64.6	1
STU100111	Student 112	DA-09	MERN Development	Jaipur	BCA	Fresher	84.2	77.8	56.6	53.8	1
STU100112	Student 113	DA-15	Data Analytics	Chennai	B.Tech	Fresher	56.1	68.4	73.8	68.5	4
STU100113	Student 114	DA-14	MERN Development	Ahmedabad	B.Com	2+ years	58.7	63.3	40	47.1	0
STU100114	Student 115	DA-13	Full Stack Development	Pune	B.Tech	1-2 years	98	57.7	64	86.1	5
STU100115	Student 116	DA-14	Data Analytics	Delhi NCR	B.Tech	Fresher	79.7	63.2	37.5	68	2
STU100116	Student 117	DA-14	Data Analytics	Kolkata	Other	1-2 years	82.8	59.3	84.5	71.6	5
STU100117	Student 118	DA-10	MERN Development	Bengaluru	B.Tech	1-2 years	55.9	83.6	75	70.7	4
STU100118	Student 119	DA-15	MERN Development	Bengaluru	B.Tech	Fresher	63.4	73.4	51.9	65.4	2
STU100119	Student 120	DA-12	MERN Development	Bengaluru	B.Tech	Fresher	67.4	83.1	69.9	74.5	3
STU100120	Student 121	DA-14	Data Analytics	Jaipur	BCA	0-1 years	63.6	40.6	71.3	35	2
STU100121	Student 122	DA-15	Data Analytics	Chennai	B.Tech	1-2 years	69.5	91.5	41	85.7	2
STU100122	Student 123	DA-11	MERN Development	Pune	BCA	1-2 years	69.4	70.8	67.2	80.5	3
STU100123	Student 124	DA-09	Full Stack Development	Remote	B.Sc	Fresher	64.2	63.1	73.9	50.2	0
STU100124	Student 125	DA-10	Data Analytics	Kolkata	B.Com	Fresher	63.2	52.8	70.8	49.2	5
STU100125	Student 126	DA-11	Full Stack Development	Chennai	BCA	Fresher	87.8	60	77.7	55.2	1
STU100126	Student 127	DA-14	Data Analytics	Mumbai	B.Sc	Fresher	54	85.5	52.1	67	1
STU100127	Student 128	DA-14	Full Stack Development	Pune	B.Sc	Fresher	60.1	66.7	76.5	35.8	5
STU100128	Student 129	DA-08	MERN Development	Delhi NCR	B.Tech	0-1 years	45.5	68.6	87.5	49.8	2
STU100129	Student 130	DA-12	Data Analytics	Bengaluru	B.Tech	Fresher	53.2	52.8	64	41.5	6
STU100130	Student 131	DA-11	MERN Development	Ahmedabad	MCA	Fresher	59.9	78.3	62.1	92.8	3
STU100131	Student 132	DA-10	Data Analytics	Mumbai	MCA	1-2 years	68.6	36.9	66	74.6	0
STU100132	Student 133	DA-09	Data Analytics	Hyderabad	BCA	Fresher	79.6	68.8	48.3	60.5	2
STU100133	Student 134	DA-11	Data Analytics	Ahmedabad	B.Tech	Fresher	79.8	58.3	74.1	51	2
STU100134	Student 135	DA-15	Data Analytics	Kolkata	B.Tech	Fresher	87.3	83	58.9	46.5	2
STU100135	Student 136	DA-11	Data Analytics	Jaipur	B.Sc	Fresher	52.1	70	71.9	83.5	4
STU100136	Student 137	DA-12	MERN Development	Pune	B.Sc	0-1 years	54.2	75.5	81.9	50.4	0
STU100137	Student 138	DA-13	MERN Development	Kolkata	B.Sc	1-2 years	50.6	60.8	64.2	83.6	0
STU100138	Student 139	DA-11	Data Analytics	Bengaluru	MCA	Fresher	93.7	72.2	76.2	15	1
STU100139	Student 140	DA-15	MERN Development	Chennai	B.Com	0-1 years	75.4	70.6	46.1	77.5	5
STU100140	Student 141	DA-15	MERN Development	Remote	Other	Fresher	80.2	70	62.1	73.7	5
STU100141	Student 142	DA-10	Full Stack Development	Chennai	MCA	Fresher	49.7	71.1	72.6	62.6	1
STU100142	Student 143	DA-12	MERN Development	Remote	BCA	Fresher	66.9	65.9	45.7	71.4	3
STU100143	Student 144	DA-11	Data Analytics	Chennai	B.Tech	1-2 years	75.4	71.7	88	51.2	1
STU100144	Student 145	DA-10	Data Analytics	Pune	BCA	Fresher	45.6	61.2	77.6	80.1	1
STU100145	Student 146	DA-08	MERN Development	Chennai	B.Sc	Fresher	59.6	57.4	55.6	87.5	4
STU100146	Student 147	DA-12	Data Analytics	Pune	Other	Fresher	73.5	61.2	64.7	48.4	3
STU100147	Student 148	DA-12	Data Analytics	Remote	B.Tech	Fresher	34.4	80.4	64.7	82.4	2
STU100148	Student 149	DA-08	Data Analytics	Ahmedabad	MCA	0-1 years	89.3	61.6	58.6	64.4	4
STU100149	Student 150	DA-10	Data Analytics	Kolkata	Other	Fresher	77	83.9	37.7	36.3	1
STU100150	Student 151	DA-15	Data Analytics	Delhi NCR	M.Tech	Fresher	49.8	74.2	55	80.4	2
STU100151	Student 152	DA-10	MERN Development	Pune	MCA	0-1 years	66.3	73.4	76.2	51.8	1
STU100152	Student 153	DA-09	Data Analytics	Chennai	B.Tech	Fresher	74.1	55.3	66.7	64.4	3
STU100153	Student 154	DA-12	MERN Development	Ahmedabad	B.Tech	1-2 years	69	79.5	79.1	78.8	0
STU100154	Student 155	DA-15	MERN Development	Pune	B.Tech	Fresher	66.1	63	49.2	81.8	3
STU100155	Student 156	DA-10	Data Analytics	Jaipur	MCA	Fresher	65.3	28.3	78.5	39.8	4
STU100156	Student 157	DA-13	Data Analytics	Chennai	B.Tech	Fresher	78.6	78.7	75.4	63.5	1
STU100157	Student 158	DA-14	Data Analytics	Delhi NCR	B.Tech	1-2 years	79.2	79.3	54.3	43.3	1
STU100158	Student 159	DA-10	Data Analytics	Mumbai	B.Sc	Fresher	77.5	61.3	67.3	49.3	2
STU100159	Student 160	DA-13	Data Analytics	Pune	B.Sc	1-2 years	77.6	76.8	54.3	77.9	1
STU100160	Student 161	DA-11	Data Analytics	Hyderabad	B.Sc	0-1 years	74.2	47.3	73.7	90.5	4
STU100161	Student 162	DA-13	MERN Development	Ahmedabad	Other	0-1 years	75.9	66.6	91.5	43.7	3
STU100162	Student 163	DA-13	MERN Development	Pune	B.Tech	1-2 years	92.2	95.1	68.4	39.7	4
STU100163	Student 164	DA-12	Data Analytics	Chennai	BCA	Fresher	65.3	56.1	51.2	48.3	2
STU100164	Student 165	DA-09	Data Analytics	Mumbai	BCA	0-1 years	41.5	44.8	59.8	52.2	2
STU100165	Student 166	DA-14	MERN Development	Remote	B.Tech	Fresher	85.6	67.2	100	49.6	7
STU100166	Student 167	DA-11	MERN Development	Jaipur	BCA	0-1 years	73.8	87.9	44.1	86.4	0
STU100167	Student 168	DA-10	MERN Development	Mumbai	B.Sc	Fresher	74.9	44.3	54	80.8	0
STU100168	Student 169	DA-08	MERN Development	Jaipur	B.Sc	0-1 years	54	65.6	67	100	2
STU100169	Student 170	DA-12	Data Analytics	Mumbai	B.Tech	0-1 years	42.1	80.6	88.3	61.2	1
STU100170	Student 171	DA-13	Data Analytics	Remote	M.Tech	Fresher	71.3	79.7	42.5	75.7	3
STU100171	Student 172	DA-08	MERN Development	Chennai	B.Com	Fresher	63.1	70.1	50.9	43.1	3
STU100172	Student 173	DA-12	Data Analytics	Mumbai	B.Tech	0-1 years	66.7	62.8	34.4	53.4	3
STU100173	Student 174	DA-10	Full Stack Development	Hyderabad	BCA	Fresher	59.1	73.6	58.7	52.2	2
STU100174	Student 175	DA-13	MERN Development	Remote	BCA	2+ years	67.8	84.9	47.7	68.9	1
STU100175	Student 176	DA-09	MERN Development	Remote	B.Tech	Fresher	56.9	59.9	81.9	65.1	4
STU100176	Student 177	DA-13	Data Analytics	Chennai	BCA	0-1 years	89.5	80.5	41.3	29.1	2
STU100177	Student 178	DA-11	MERN Development	Kolkata	B.Tech	Fresher	64.1	78.8	87.8	74.9	2
STU100178	Student 179	DA-15	MERN Development	Pune	B.Com	0-1 years	79.9	66	87	71.9	0
STU100179	Student 180	DA-09	Data Analytics	Pune	BCA	Fresher	74.1	50.9	57.9	79.7	0
STU100180	Student 181	DA-11	Data Analytics	Kolkata	Other	0-1 years	86.5	56.9	24.7	58.3	3
STU100181	Student 182	DA-09	MERN Development	Remote	B.Tech	Fresher	69.7	91.1	72.9	69.2	0
STU100182	Student 183	DA-15	MERN Development	Delhi NCR	B.Tech	2+ years	80.8	89.5	83.8	71.3	2
STU100183	Student 184	DA-14	Data Analytics	Hyderabad	BCA	Fresher	77.8	73.3	44.2	100	2
STU100184	Student 185	DA-10	Data Analytics	Ahmedabad	M.Tech	2+ years	90.3	98	53.6	32.8	6
STU100185	Student 186	DA-13	MERN Development	Ahmedabad	B.Sc	Fresher	77.7	69.1	68.5	82.9	0
STU100186	Student 187	DA-14	MERN Development	Chennai	MCA	Fresher	55.4	50.8	56.5	74.6	3
STU100187	Student 188	DA-12	MERN Development	Hyderabad	BCA	0-1 years	64.2	48.1	96.1	69.7	5
STU100188	Student 189	DA-12	MERN Development	Pune	B.Tech	0-1 years	48.7	50.6	64.5	61.9	6
STU100189	Student 190	DA-10	Data Analytics	Mumbai	B.Sc	0-1 years	62.3	74.1	72.2	68.5	4
STU100190	Student 191	DA-09	MERN Development	Mumbai	B.Sc	Fresher	46.3	61.2	79.7	66	3
STU100191	Student 192	DA-15	Data Analytics	Ahmedabad	B.Tech	2+ years	78.3	59.7	37.1	67.5	0
STU100192	Student 193	DA-15	Full Stack Development	Remote	B.Tech	Fresher	40	67.9	69.6	49.5	2
STU100193	Student 194	DA-13	MERN Development	Pune	BCA	Fresher	51	93.5	56.3	54.7	0
STU100194	Student 195	DA-11	Data Analytics	Hyderabad	BCA	Fresher	71.8	94.4	53.8	65	0
STU100195	Student 196	DA-11	Data Analytics	Remote	MCA	Fresher	79	72.8	57.6	39.3	2
STU100196	Student 197	DA-13	MERN Development	Jaipur	BCA	Fresher	36.8	80.9	63	71.3	4
STU100197	Student 198	DA-15	Data Analytics	Kolkata	B.Sc	Fresher	72.6	80	54.7	61.2	2
STU100198	Student 199	DA-14	Data Analytics	Ahmedabad	MCA	1-2 years	76.7	74.3	65	48.3	3
STU100199	Student 200	DA-14	MERN Development	Pune	B.Sc	Fresher	41.8	52.7	47.7	59.9	0
STU100200	Student 201	DA-13	Data Analytics	Chennai	B.Sc	0-1 years	40.1	76.6	81.1	74.5	1
STU100201	Student 202	DA-09	MERN Development	Mumbai	M.Tech	Fresher	67.2	60.8	61	63.5	1
STU100202	Student 203	DA-09	Data Analytics	Mumbai	B.Sc	Fresher	74	58.9	79.5	71.5	1
STU100203	Student 204	DA-15	MERN Development	Remote	M.Tech	Fresher	60	75.4	86.4	65.3	1
STU100204	Student 205	DA-12	Data Analytics	Jaipur	B.Sc	1-2 years	70.1	92.2	93.2	73.8	3
STU100205	Student 206	DA-08	Data Analytics	Bengaluru	B.Tech	Fresher	67.1	73.5	63.8	80.5	4
STU100206	Student 207	DA-09	MERN Development	Bengaluru	B.Tech	Fresher	97	64.3	33.5	38.1	0
STU100207	Student 208	DA-13	MERN Development	Pune	B.Tech	Fresher	33.4	64.6	71	49.6	1
STU100208	Student 209	DA-08	Data Analytics	Hyderabad	B.Tech	Fresher	60	77.9	65.7	64.9	1
STU100209	Student 210	DA-09	Data Analytics	Hyderabad	MCA	2+ years	61.1	65.1	62.9	60.1	0
STU100210	Student 211	DA-12	MERN Development	Hyderabad	B.Sc	1-2 years	41.3	65.3	71.6	51.4	3
STU100211	Student 212	DA-13	MERN Development	Delhi NCR	B.Sc	Fresher	72.4	59.8	76	23.9	3
STU100212	Student 213	DA-13	Full Stack Development	Bengaluru	BCA	Fresher	58.6	60.2	66.7	85.6	3
STU100213	Student 214	DA-10	Full Stack Development	Remote	B.Sc	0-1 years	53.6	83.3	61.3	47.3	4
STU100214	Student 215	DA-13	MERN Development	Ahmedabad	B.Tech	Fresher	48.2	70.2	78.5	78.5	7
STU100215	Student 216	DA-10	Data Analytics	Mumbai	B.Tech	1-2 years	68.5	60.7	84.6	44.7	3
STU100216	Student 217	DA-11	MERN Development	Mumbai	MCA	Fresher	74.3	69.3	91.5	77.8	0
STU100217	Student 218	DA-13	MERN Development	Ahmedabad	B.Tech	Fresher	64.3	75.5	76.7	35.1	3
STU100218	Student 219	DA-13	Data Analytics	Mumbai	B.Tech	Fresher	80.7	54.9	53.5	53.5	3
STU100219	Student 220	DA-14	Data Analytics	Jaipur	B.Tech	1-2 years	72.6	74	100	41.7	2
STU100220	Student 221	DA-13	Data Analytics	Bengaluru	B.Tech	Fresher	94.2	76.7	52.6	96	1
STU100221	Student 222	DA-12	Data Analytics	Bengaluru	B.Tech	Fresher	50.6	92.6	66.1	53.8	3
STU100222	Student 223	DA-09	Data Analytics	Delhi NCR	BCA	Fresher	45.7	74	95	52.4	1
STU100223	Student 224	DA-11	MERN Development	Jaipur	B.Tech	Fresher	76.1	48.3	68.8	42.7	3
STU100224	Student 225	DA-10	MERN Development	Pune	B.Tech	Fresher	62.9	77.2	100	73.3	1
STU100225	Student 226	DA-10	MERN Development	Bengaluru	MCA	Fresher	46.9	72.1	59.8	69.6	3
STU100226	Student 227	DA-15	Data Analytics	Ahmedabad	B.Tech	2+ years	52.2	70	56.2	81.5	3
STU100227	Student 228	DA-11	Data Analytics	Ahmedabad	B.Sc	Fresher	78.2	85	71.5	74	4
STU100228	Student 229	DA-15	MERN Development	Ahmedabad	B.Tech	Fresher	81.2	74.5	54	57.3	3
STU100229	Student 230	DA-13	Data Analytics	Ahmedabad	B.Com	1-2 years	78.6	78.3	86.7	35	3
STU100230	Student 231	DA-14	MERN Development	Hyderabad	MCA	1-2 years	68.5	58.3	54.4	49.3	0
STU100231	Student 232	DA-12	Full Stack Development	Delhi NCR	BCA	0-1 years	63.6	74.7	75.8	67.8	3
STU100232	Student 233	DA-12	Data Analytics	Hyderabad	B.Tech	0-1 years	64.3	61.8	74.8	89.5	4
STU100233	Student 234	DA-12	Data Analytics	Kolkata	B.Tech	0-1 years	70.8	61.7	74.9	93.4	1
STU100234	Student 235	DA-10	Data Analytics	Pune	MCA	Fresher	69.6	62.6	81.6	44.4	4
STU100235	Student 236	DA-13	Full Stack Development	Ahmedabad	BCA	0-1 years	52.3	48.9	55	62	0
STU100236	Student 237	DA-10	MERN Development	Kolkata	B.Tech	Fresher	82.2	63.8	68.3	64.9	1
STU100237	Student 238	DA-08	MERN Development	Jaipur	B.Com	Fresher	67.7	66.3	61	67	5
STU100238	Student 239	DA-13	Data Analytics	Ahmedabad	BCA	Fresher	33.8	58.6	87.2	65.9	2
STU100239	Student 240	DA-09	Full Stack Development	Jaipur	B.Sc	0-1 years	48.2	89.8	71.9	47.8	2
STU100240	Student 241	DA-15	Data Analytics	Kolkata	M.Tech	1-2 years	60.8	68.6	96.5	61.3	0
STU100241	Student 242	DA-15	Data Analytics	Ahmedabad	M.Tech	0-1 years	70.2	63	90.4	54.7	1
STU100242	Student 243	DA-15	MERN Development	Bengaluru	B.Sc	Fresher	67.1	58.7	46.8	65.4	1
STU100243	Student 244	DA-11	Full Stack Development	Delhi NCR	B.Com	Fresher	56.6	86.7	64.1	86.4	4
STU100244	Student 245	DA-08	Data Analytics	Delhi NCR	Other	0-1 years	85.5	59.6	68.6	62.6	2
STU100245	Student 246	DA-15	Data Analytics	Mumbai	B.Com	Fresher	78.3	69.4	63.1	49.4	3
STU100246	Student 247	DA-11	Data Analytics	Jaipur	B.Tech	Fresher	66.5	78.2	56.3	89.3	4
STU100247	Student 248	DA-15	Data Analytics	Remote	BCA	Fresher	43.5	51.5	62.5	64.3	2
STU100248	Student 249	DA-15	Data Analytics	Bengaluru	B.Tech	Fresher	62.4	63.8	75.4	62.4	0
STU100249	Student 250	DA-14	Full Stack Development	Chennai	M.Tech	Fresher	61.3	71.2	79.5	66	1
STU100250	Student 251	DA-10	MERN Development	Ahmedabad	B.Tech	Fresher	41.8	66.7	49.4	68.4	0
STU100251	Student 252	DA-11	MERN Development	Remote	BCA	1-2 years	74.8	73.8	41.7	100	1
STU100252	Student 253	DA-14	MERN Development	Jaipur	B.Tech	Fresher	69.8	69	46.5	100	2
STU100253	Student 254	DA-11	MERN Development	Hyderabad	B.Sc	Fresher	52.5	79.1	64.5	71.7	2
STU100254	Student 255	DA-09	MERN Development	Kolkata	B.Sc	2+ years	70.7	53	68.7	73.8	0
STU100255	Student 256	DA-12	MERN Development	Mumbai	B.Tech	1-2 years	81.7	74.7	69	58.8	2
STU100256	Student 257	DA-15	Data Analytics	Hyderabad	MCA	Fresher	74.7	67.8	59.6	45.1	3
STU100257	Student 258	DA-13	MERN Development	Bengaluru	BCA	Fresher	58.2	69.1	62	86.4	2
STU100258	Student 259	DA-12	MERN Development	Hyderabad	B.Tech	Fresher	98	73	41.5	30	3
STU100259	Student 260	DA-09	MERN Development	Remote	Other	Fresher	73.5	52.2	60.6	62.5	0
STU100260	Student 261	DA-13	Full Stack Development	Chennai	B.Sc	1-2 years	57.6	64	76.4	82.4	2
STU100261	Student 262	DA-15	Data Analytics	Jaipur	B.Tech	Fresher	91.4	82.1	61.7	71.7	4
STU100262	Student 263	DA-09	MERN Development	Pune	Other	0-1 years	40	56.2	38.9	80.8	1
STU100263	Student 264	DA-12	Data Analytics	Mumbai	BCA	1-2 years	49.5	70.4	93.6	54.2	3
STU100264	Student 265	DA-14	MERN Development	Hyderabad	B.Sc	Fresher	59.6	70.3	50.8	60.1	2
STU100265	Student 266	DA-13	Data Analytics	Jaipur	MCA	Fresher	81.6	71.4	68.4	74.8	3
STU100266	Student 267	DA-13	Data Analytics	Delhi NCR	BCA	1-2 years	57.1	33.6	71.2	62.6	0
STU100267	Student 268	DA-13	Data Analytics	Remote	B.Sc	0-1 years	65.1	89.1	89.4	51.5	2
STU100268	Student 269	DA-11	MERN Development	Chennai	B.Tech	Fresher	53.2	54.9	63.6	80.5	3
STU100269	Student 270	DA-10	Data Analytics	Pune	BCA	Fresher	77.5	87.5	71	70.2	2
STU100270	Student 271	DA-14	Full Stack Development	Jaipur	B.Tech	1-2 years	74.1	54.7	57.4	45.1	1
STU100271	Student 272	DA-14	Data Analytics	Jaipur	B.Sc	Fresher	45.2	73.9	57.6	44	2
STU100272	Student 273	DA-14	Full Stack Development	Pune	B.Sc	Fresher	66.3	62	63	63.9	2
STU100273	Student 274	DA-15	MERN Development	Ahmedabad	B.Sc	Fresher	70.8	56.6	83.3	54.4	3
STU100274	Student 275	DA-12	Data Analytics	Remote	MCA	2+ years	64.2	98	80.1	59.9	3
STU100275	Student 276	DA-12	Data Analytics	Mumbai	B.Tech	Fresher	65.9	64.6	54.1	45.4	3
STU100276	Student 277	DA-14	MERN Development	Remote	B.Tech	Fresher	56.7	48	71.4	76.9	1
STU100277	Student 278	DA-13	MERN Development	Ahmedabad	B.Tech	Fresher	79.5	88.1	68.7	82.7	3
STU100278	Student 279	DA-13	MERN Development	Kolkata	Other	2+ years	55.5	79.7	62.6	44	3
STU100279	Student 280	DA-14	Data Analytics	Remote	M.Tech	Fresher	81.1	89.8	44.6	43.1	3
STU100280	Student 281	DA-15	MERN Development	Pune	B.Com	0-1 years	67	49.3	69.5	84.9	4
STU100281	Student 282	DA-11	Full Stack Development	Chennai	B.Tech	Fresher	59.6	55.4	72.3	79.6	1
STU100282	Student 283	DA-11	Data Analytics	Remote	B.Sc	0-1 years	66.1	73.2	61.1	50.2	1
STU100283	Student 284	DA-09	Data Analytics	Hyderabad	B.Sc	0-1 years	68.3	62.9	60.4	71.4	1
STU100284	Student 285	DA-12	Data Analytics	Chennai	B.Sc	Fresher	61.8	59.8	95.8	63.1	5
STU100285	Student 286	DA-08	MERN Development	Mumbai	MCA	Fresher	61.3	77.8	59.1	50.3	3
STU100286	Student 287	DA-12	MERN Development	Pune	BCA	Fresher	52	50.9	81.6	74.7	2
STU100287	Student 288	DA-12	Data Analytics	Kolkata	B.Sc	Fresher	88.6	51.2	60.9	60.2	0
STU100288	Student 289	DA-10	Data Analytics	Delhi NCR	MCA	0-1 years	54.9	72.1	66.4	67.1	2
STU100289	Student 290	DA-12	Data Analytics	Chennai	B.Tech	Fresher	48.7	54.3	61.5	80.8	3
STU100290	Student 291	DA-08	Data Analytics	Ahmedabad	B.Com	0-1 years	73.5	61.5	64.6	44.2	7
STU100291	Student 292	DA-08	Data Analytics	Chennai	BCA	Fresher	38.7	70.9	47.1	91.2	0
STU100292	Student 293	DA-14	Full Stack Development	Delhi NCR	MCA	Fresher	67.4	58.5	77.8	63.6	2
STU100293	Student 294	DA-11	Data Analytics	Remote	MCA	Fresher	50.3	56	56.9	74.6	2
STU100294	Student 295	DA-09	Data Analytics	Hyderabad	B.Sc	Fresher	73.6	85.9	44.9	41.5	2
STU100295	Student 296	DA-12	MERN Development	Ahmedabad	B.Tech	Fresher	64.1	65	81.2	71.7	2
STU100296	Student 297	DA-14	MERN Development	Delhi NCR	B.Sc	Fresher	53.7	77.1	91.1	38.1	2
STU100297	Student 298	DA-10	MERN Development	Delhi NCR	B.Tech	Fresher	64.4	59.8	65.3	68.2	2
STU100298	Student 299	DA-13	Data Analytics	Hyderabad	Other	1-2 years	73.6	65.8	70	63.7	2
STU100299	Student 300	DA-09	Data Analytics	Mumbai	B.Tech	1-2 years	60.3	70.9	80.5	45.7	2
STU100300	Student 301	DA-08	Full Stack Development	Chennai	B.Tech	1-2 years	61.4	68.1	51.6	67.5	2
STU100301	Student 302	DA-12	MERN Development	Remote	Other	2+ years	80.9	71.3	68.9	48.1	0
STU100302	Student 303	DA-12	Data Analytics	Chennai	B.Tech	1-2 years	73.2	97.9	86.6	48.2	4
STU100303	Student 304	DA-13	MERN Development	Pune	B.Tech	Fresher	59.9	81.4	66.5	67.1	2
STU100304	Student 305	DA-13	Full Stack Development	Ahmedabad	M.Tech	Fresher	68.2	75.9	60.3	51	4
STU100305	Student 306	DA-15	Data Analytics	Kolkata	B.Tech	Fresher	62.2	83.6	66.9	91.3	2
STU100306	Student 307	DA-12	MERN Development	Pune	B.Tech	Fresher	82.5	62.1	52.4	58.6	1
STU100307	Student 308	DA-11	Full Stack Development	Delhi NCR	B.Tech	2+ years	41.4	91.1	90.9	59.4	1
STU100308	Student 309	DA-14	Data Analytics	Kolkata	B.Com	Fresher	75.2	47.2	80.7	73.8	2
STU100309	Student 310	DA-10	MERN Development	Jaipur	B.Tech	0-1 years	74.2	75.4	74.3	50.8	2
STU100310	Student 311	DA-11	MERN Development	Chennai	MCA	Fresher	56	87.1	67.8	60.2	3
STU100311	Student 312	DA-08	MERN Development	Delhi NCR	BCA	2+ years	53.4	48.1	62.5	64.8	2
STU100312	Student 313	DA-08	Data Analytics	Hyderabad	B.Tech	0-1 years	84.3	69.3	55.1	96.3	3
STU100313	Student 314	DA-15	Data Analytics	Remote	B.Tech	Fresher	63.8	60.6	50.7	65.2	2
STU100314	Student 315	DA-14	MERN Development	Jaipur	Other	Fresher	88.5	49.4	83.5	82.3	3
STU100315	Student 316	DA-13	Data Analytics	Bengaluru	BCA	1-2 years	51.8	71	79.7	83.7	4
STU100316	Student 317	DA-11	Data Analytics	Ahmedabad	B.Tech	1-2 years	65.7	63.2	49.7	31.6	1
STU100317	Student 318	DA-09	Data Analytics	Jaipur	B.Tech	1-2 years	58.5	83.6	62.1	36.9	5
STU100318	Student 319	DA-09	Data Analytics	Pune	BCA	0-1 years	60.6	67.2	61.2	68.9	6
STU100319	Student 320	DA-10	Full Stack Development	Remote	B.Sc	Fresher	72.1	53	75.3	55.5	4
STU100320	Student 321	DA-12	Data Analytics	Delhi NCR	B.Tech	Fresher	55.7	65.8	81.4	67.4	2
STU100321	Student 322	DA-13	Full Stack Development	Remote	B.Tech	1-2 years	64.4	61.2	51.5	49	2
STU100322	Student 323	DA-13	Data Analytics	Delhi NCR	MCA	Fresher	55.6	88.5	53.6	100	0
STU100323	Student 324	DA-10	MERN Development	Hyderabad	BCA	Fresher	76.1	73.2	57.1	68.3	3
STU100324	Student 325	DA-15	Data Analytics	Remote	B.Tech	Fresher	95.8	68.1	61.4	79.5	0
STU100325	Student 326	DA-13	MERN Development	Mumbai	B.Tech	0-1 years	86.4	95.4	34	79.1	2
STU100326	Student 327	DA-12	MERN Development	Pune	BCA	0-1 years	52.5	72.3	30.2	83.7	4
STU100327	Student 328	DA-13	Data Analytics	Bengaluru	B.Tech	Fresher	59.9	62.1	67	73	3
STU100328	Student 329	DA-11	Full Stack Development	Hyderabad	B.Tech	Fresher	66.2	63.5	68.7	49.7	1
STU100329	Student 330	DA-10	Data Analytics	Kolkata	MCA	Fresher	36.4	75.5	64.6	86.4	3
STU100330	Student 331	DA-11	MERN Development	Bengaluru	BCA	0-1 years	66.2	57.6	83.5	87.6	4
STU100331	Student 332	DA-13	Full Stack Development	Hyderabad	BCA	2+ years	74.1	98	38.5	67.3	3
STU100332	Student 333	DA-08	MERN Development	Remote	B.Sc	Fresher	66.8	72.2	92.5	72.8	0
STU100333	Student 334	DA-09	Full Stack Development	Kolkata	MCA	Fresher	65.5	70.3	63.1	42.2	2
STU100334	Student 335	DA-08	Data Analytics	Bengaluru	B.Tech	0-1 years	57.1	42.5	65.3	77.3	1
STU100335	Student 336	DA-08	Data Analytics	Kolkata	B.Tech	Fresher	61.8	36.2	70.5	87.6	3
STU100336	Student 337	DA-14	Data Analytics	Jaipur	B.Tech	Fresher	59.9	59.2	48.9	70.6	2
STU100337	Student 338	DA-13	MERN Development	Hyderabad	B.Com	Fresher	51.4	60.5	57.9	54.8	0
STU100338	Student 339	DA-12	MERN Development	Delhi NCR	B.Sc	0-1 years	80.9	58.1	88.6	39.9	2
STU100339	Student 340	DA-09	Data Analytics	Kolkata	B.Tech	Fresher	90.7	65.7	72.3	55	1
STU100340	Student 341	DA-12	MERN Development	Bengaluru	B.Tech	2+ years	57.8	40.4	63.6	41.5	1
STU100341	Student 342	DA-12	Data Analytics	Chennai	MCA	Fresher	51.8	76.6	42.8	100	3
STU100342	Student 343	DA-09	Data Analytics	Mumbai	B.Tech	Fresher	55.7	67.3	44	67.6	2
STU100343	Student 344	DA-11	MERN Development	Chennai	MCA	Fresher	52.4	74.4	57.5	75.8	3
STU100344	Student 345	DA-11	Data Analytics	Jaipur	B.Com	0-1 years	59.9	71.8	66.4	28.6	3
STU100345	Student 346	DA-13	MERN Development	Bengaluru	B.Tech	1-2 years	71	57	81.4	58.1	1
STU100346	Student 347	DA-13	Data Analytics	Pune	B.Tech	Fresher	85	73.3	79.2	44	1
STU100347	Student 348	DA-08	MERN Development	Ahmedabad	B.Tech	Fresher	43.2	87	83.8	81.9	3
STU100348	Student 349	DA-11	Data Analytics	Jaipur	B.Tech	Fresher	81.2	57.8	61	73.8	2
STU100349	Student 350	DA-13	Data Analytics	Delhi NCR	B.Sc	Fresher	66.9	82	45.8	16.7	1
STU100350	Student 351	DA-12	MERN Development	Remote	B.Tech	0-1 years	35.1	86.1	54	73.5	3
STU100351	Student 352	DA-14	MERN Development	Ahmedabad	BCA	0-1 years	48.1	69.7	66.6	77.2	2
STU100352	Student 353	DA-13	Data Analytics	Kolkata	BCA	Fresher	74.6	65.9	71.5	49.3	2
STU100353	Student 354	DA-09	Data Analytics	Hyderabad	B.Com	2+ years	54.1	64.2	49	58.8	1
STU100354	Student 355	DA-08	MERN Development	Bengaluru	BCA	0-1 years	61.2	69.6	58.3	62.8	1
STU100355	Student 356	DA-13	Data Analytics	Bengaluru	B.Tech	Fresher	65.1	98	50.4	61.6	0
STU100356	Student 357	DA-08	MERN Development	Pune	B.Tech	Fresher	84.7	59	97.6	62.2	1
STU100357	Student 358	DA-12	MERN Development	Remote	B.Sc	Fresher	47.9	75.5	77.5	73.9	3
STU100358	Student 359	DA-15	Data Analytics	Hyderabad	B.Tech	Fresher	76.6	73	61	66.5	1
STU100359	Student 360	DA-12	Data Analytics	Delhi NCR	B.Tech	Fresher	86.1	82.7	58.8	77.8	3
STU100360	Student 361	DA-11	MERN Development	Jaipur	Other	0-1 years	52.3	67.4	90.9	83.7	1
STU100361	Student 362	DA-13	Data Analytics	Mumbai	B.Tech	Fresher	78.7	72.8	50.2	71.3	3
STU100362	Student 363	DA-12	MERN Development	Mumbai	B.Tech	Fresher	59.1	57	63.5	67.3	2
STU100363	Student 364	DA-12	Data Analytics	Chennai	M.Tech	0-1 years	56.6	60	52.5	32	3
STU100364	Student 365	DA-15	MERN Development	Mumbai	B.Tech	1-2 years	62	67.1	54.7	63.2	4
STU100365	Student 366	DA-11	Data Analytics	Mumbai	B.Tech	1-2 years	70.4	45.1	71.8	64.1	2
STU100366	Student 367	DA-15	MERN Development	Kolkata	B.Tech	2+ years	55.8	62.7	30.1	100	2
STU100367	Student 368	DA-15	Data Analytics	Chennai	MCA	Fresher	80.7	74.4	91.9	71.4	2
STU100368	Student 369	DA-10	Data Analytics	Remote	Other	Fresher	60.5	84.8	75.3	47.9	4
STU100369	Student 370	DA-08	MERN Development	Hyderabad	B.Sc	1-2 years	36.5	60.6	62.4	83.6	2
STU100370	Student 371	DA-09	Data Analytics	Bengaluru	B.Tech	1-2 years	65.9	66.9	47.5	78.4	1
STU100371	Student 372	DA-08	Data Analytics	Bengaluru	B.Tech	Fresher	47.8	68.4	30.7	54.1	1
STU100372	Student 373	DA-09	Data Analytics	Delhi NCR	B.Sc	Fresher	63.1	60.3	62.2	53.1	1
STU100373	Student 374	DA-13	Data Analytics	Hyderabad	MCA	Fresher	72.5	62.9	55.9	51.3	3
STU100374	Student 375	DA-08	Full Stack Development	Chennai	B.Sc	0-1 years	57.1	78.7	60.7	34.3	0
STU100375	Student 376	DA-11	MERN Development	Ahmedabad	B.Sc	0-1 years	41.2	98	65.2	88.8	1
STU100376	Student 377	DA-14	Data Analytics	Remote	Other	0-1 years	51.9	71.8	78.2	63.9	0
STU100377	Student 378	DA-08	MERN Development	Remote	B.Tech	Fresher	86.5	82.8	76.3	63	3
STU100378	Student 379	DA-14	MERN Development	Jaipur	B.Tech	Fresher	69.8	49.1	70.2	87.8	3
STU100379	Student 380	DA-10	Full Stack Development	Delhi NCR	M.Tech	Fresher	79.9	72.9	86.5	58.8	1
STU100380	Student 381	DA-09	Data Analytics	Hyderabad	B.Tech	Fresher	92	89.4	62.5	45.6	2
STU100381	Student 382	DA-13	MERN Development	Bengaluru	B.Tech	2+ years	97.9	83.3	67.3	83.4	2
STU100382	Student 383	DA-13	MERN Development	Kolkata	B.Sc	Fresher	70.2	65.3	88.5	64.7	0
STU100383	Student 384	DA-14	MERN Development	Remote	BCA	Fresher	62.8	81.8	94	57.9	3
STU100384	Student 385	DA-13	Data Analytics	Pune	B.Tech	0-1 years	57.6	72.5	67.6	60.1	1
STU100385	Student 386	DA-14	Data Analytics	Chennai	B.Com	Fresher	68.5	48.8	61.7	56.8	1
STU100386	Student 387	DA-10	MERN Development	Mumbai	B.Tech	2+ years	73.9	56.6	86.3	66.5	3
STU100387	Student 388	DA-09	Data Analytics	Mumbai	BCA	Fresher	77.6	78	64.9	46.8	1
STU100388	Student 389	DA-13	Full Stack Development	Hyderabad	B.Tech	1-2 years	51.8	64.9	59.9	54.7	4
STU100389	Student 390	DA-14	Data Analytics	Ahmedabad	M.Tech	0-1 years	52	47	62.9	93.7	3
STU100390	Student 391	DA-15	MERN Development	Delhi NCR	B.Tech	Fresher	63.4	71.1	81.7	63.2	4
STU100391	Student 392	DA-11	Full Stack Development	Remote	MCA	Fresher	67	59.5	65.2	64.1	0
STU100392	Student 393	DA-11	MERN Development	Bengaluru	B.Tech	Fresher	91.2	30.2	62.2	35.3	5
STU100393	Student 394	DA-14	MERN Development	Hyderabad	BCA	Fresher	31.6	66.4	52	50.4	5
STU100394	Student 395	DA-11	MERN Development	Ahmedabad	MCA	Fresher	57.9	43.2	57.2	70.7	2
STU100395	Student 396	DA-15	Data Analytics	Kolkata	B.Tech	1-2 years	79.7	66.9	74.6	73.7	3
STU100396	Student 397	DA-14	MERN Development	Remote	B.Tech	Fresher	52	66.4	76.5	58.4	0
STU100397	Student 398	DA-11	Data Analytics	Hyderabad	B.Sc	Fresher	66.7	98	42.4	77.3	2
STU100398	Student 399	DA-13	MERN Development	Kolkata	B.Tech	Fresher	81.4	76.2	68.6	71.7	1
STU100399	Student 400	DA-13	Data Analytics	Delhi NCR	Other	0-1 years	76.9	72.4	82	70.3	3
STU100400	Student 401	DA-09	MERN Development	Remote	B.Tech	1-2 years	77.2	85.9	31.8	55.7	2
STU100401	Student 402	DA-15	MERN Development	Hyderabad	MCA	Fresher	64	62.2	72.5	76.4	1
STU100402	Student 403	DA-12	Data Analytics	Delhi NCR	M.Tech	Fresher	68.8	62.2	78	83.4	0
STU100403	Student 404	DA-14	Data Analytics	Mumbai	BCA	Fresher	69.5	57.7	82.2	84.4	1
STU100404	Student 405	DA-11	Full Stack Development	Delhi NCR	B.Tech	Fresher	59	84.2	77.9	71.2	3
STU100405	Student 406	DA-15	Data Analytics	Pune	B.Tech	Fresher	79.5	70.7	58	64.5	1
STU100406	Student 407	DA-11	Data Analytics	Chennai	Other	Fresher	47.4	58.7	45.5	80.6	0
STU100407	Student 408	DA-08	Data Analytics	Bengaluru	MCA	1-2 years	57	79	69.3	59	1
STU100408	Student 409	DA-15	Full Stack Development	Jaipur	BCA	Fresher	79.6	51.2	72.8	60.9	3
STU100409	Student 410	DA-09	Full Stack Development	Mumbai	B.Tech	1-2 years	37.4	56.1	54.9	52.5	1
STU100410	Student 411	DA-11	MERN Development	Jaipur	B.Tech	Fresher	69.1	63.8	68.1	65.7	1
STU100411	Student 412	DA-15	MERN Development	Remote	B.Sc	1-2 years	83.5	69.4	57.8	50.8	2
STU100412	Student 413	DA-15	Data Analytics	Delhi NCR	Other	2+ years	55.5	72.6	71.3	33.5	2
STU100413	Student 414	DA-12	Full Stack Development	Delhi NCR	B.Tech	2+ years	73.2	65	61.9	80.8	2
STU100414	Student 415	DA-13	Data Analytics	Mumbai	MCA	0-1 years	68.9	71.3	41.3	100	4
STU100415	Student 416	DA-11	Data Analytics	Mumbai	B.Tech	Fresher	76.8	78.7	69.6	46.9	5
STU100416	Student 417	DA-10	Data Analytics	Chennai	MCA	Fresher	67.2	89.7	78.7	71.9	1
STU100417	Student 418	DA-11	MERN Development	Mumbai	BCA	0-1 years	84.2	68.6	81.9	54.6	2
STU100418	Student 419	DA-13	MERN Development	Mumbai	MCA	1-2 years	72.6	91.6	60.2	86.8	3
STU100419	Student 420	DA-14	Data Analytics	Jaipur	B.Com	Fresher	79.9	69.7	72.5	17.3	4
STU100420	Student 421	DA-14	Full Stack Development	Chennai	B.Sc	2+ years	79.1	64.2	44.8	91.7	1
`;

const parsedStudents = RAW_STUDENT_TEXT.trim().split("\n").filter(Boolean).map(line => {
  const parts = line.split("\t");
  return {
    student_id: parts[0].trim(),
    name: parts[1].trim(),
    batch: parts[2].trim(),
    course: parts[3].trim(),
    city: parts[4].trim(),
    education: parts[5].trim(),
    experience: parts[6].trim(),
    s1: parseFloat(parts[7]),
    s2: parseFloat(parts[8]),
    s3: parseFloat(parts[9]),
    s4: parseFloat(parts[10]),
    apps: parseInt(parts[11], 10),
    email: `${parts[0].trim().toLowerCase()}@student.edu`
  };
});

module.exports = parsedStudents;
