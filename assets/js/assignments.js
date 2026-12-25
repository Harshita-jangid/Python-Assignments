const ASSIGNMENTS = [
  {
    number: 1,
    title: "Electricity bill calculator",
    topic: "Conditionals",
    difficulty: "Beginner",
    description:
      "Calculates a slab-based electricity bill with a meter charge.",
    question:
      "Read a customer name and units used, then print a slab-wise bill.",
    filename: "Assignment1.py",
    note: "Captured from a real run on Linux.",
    code: 'print("Electricity Bill Calculator")\r\nprint("-"* 40)\r\nprint("Enter Details ---") \r\nc_name = input("Enter Customer Name--")\r\nu =  int(input("Enter Units--"))\r\nprint("-"* 40)\r\nmc = 0 \r\nuc1 = uc2 = uc3 = uc4 = 0\r\nif u >= 0 and u <= 50:\r\n    uc1=u\r\n    mc=200\r\nelif u >= 51 and u <=150:\r\n    uc1 = 50\r\n    uc2 = (u - 50)\r\n    mc = 250\r\n\r\nelif u >= 151 and u <=250:\r\n    uc1 = 50\r\n    uc2 = 100\r\n    uc3 = (u - 150)\r\n    mc = 300\r\nelif u >= 251:\r\n    uc1 = 50\r\n    uc2 = 100\r\n    uc3 = 100\r\n    uc4 = (u-250)\r\n    mc = 400\r\nprint("-" * 40)\r\nprint("Electricity Bill Calculator")\r\nprint("-"* 40)\r\nprint(f"Customer Name --- {c_name}")     \r\nprint(f"Units --- {u} units")\r\nprint("-"* 40)\r\nprint(f"Category 1 ({uc1}) @4.25 -- Rs. {uc1*4.25}")\r\nprint(f"Category 2 ({uc2}) @5.75 -- Rs. {uc2*5.75}")\r\nprint(f"Category 3 ({uc3}) @7.00 -- Rs. {uc3*7.00}")\r\nprint(f"Category 4 ({uc4}) @8.25 -- Rs. {uc4*8.25}")\r\nprint(f"\\nMeter Charge  @ {u} - Rs.{mc}")\r\nprint("-"*40)\r\nuc = (uc1*4.25) + (uc2*5.75) + (uc3*7) + (uc4*8.25)\r\nprint(f"Total Meter Unit Amount, unit @ {u} and charges Rs. {uc}")\r\nprint(f"Net Bill Amount --  Rs.{mc+uc}" )\r\nprint(f"Net Bill Amount -- Rs.{round(uc+mc)}")\r\n',
    cases: [
      {
        label: "0 to 50 units",
        sample: ["Typed values: Aman | 30"],
        output:
          "Electricity Bill Calculator\n----------------------------------------\nEnter Details ---\nEnter Customer Name--Aman\nEnter Units--30\n----------------------------------------\n----------------------------------------\nElectricity Bill Calculator\n----------------------------------------\nCustomer Name --- Aman\nUnits --- 30 units\n----------------------------------------\nCategory 1 (30) @4.25 -- Rs. 127.5\nCategory 2 (0) @5.75 -- Rs. 0.0\nCategory 3 (0) @7.00 -- Rs. 0.0\nCategory 4 (0) @8.25 -- Rs. 0.0\n\nMeter Charge  @ 30 - Rs.200\n----------------------------------------\nTotal Meter Unit Amount, unit @ 30 and charges Rs. 127.5\nNet Bill Amount --  Rs.327.5\nNet Bill Amount -- Rs.328",
        error: false,
      },
      {
        label: "51 to 150 units",
        sample: ["Typed values: Aman | 120"],
        output:
          "Electricity Bill Calculator\n----------------------------------------\nEnter Details ---\nEnter Customer Name--Aman\nEnter Units--120\n----------------------------------------\n----------------------------------------\nElectricity Bill Calculator\n----------------------------------------\nCustomer Name --- Aman\nUnits --- 120 units\n----------------------------------------\nCategory 1 (50) @4.25 -- Rs. 212.5\nCategory 2 (70) @5.75 -- Rs. 402.5\nCategory 3 (0) @7.00 -- Rs. 0.0\nCategory 4 (0) @8.25 -- Rs. 0.0\n\nMeter Charge  @ 120 - Rs.250\n----------------------------------------\nTotal Meter Unit Amount, unit @ 120 and charges Rs. 615.0\nNet Bill Amount --  Rs.865.0\nNet Bill Amount -- Rs.865",
        error: false,
      },
      {
        label: "151 to 250 units",
        sample: ["Typed values: Aman | 180"],
        output:
          "Electricity Bill Calculator\n----------------------------------------\nEnter Details ---\nEnter Customer Name--Aman\nEnter Units--180\n----------------------------------------\n----------------------------------------\nElectricity Bill Calculator\n----------------------------------------\nCustomer Name --- Aman\nUnits --- 180 units\n----------------------------------------\nCategory 1 (50) @4.25 -- Rs. 212.5\nCategory 2 (100) @5.75 -- Rs. 575.0\nCategory 3 (30) @7.00 -- Rs. 210.0\nCategory 4 (0) @8.25 -- Rs. 0.0\n\nMeter Charge  @ 180 - Rs.300\n----------------------------------------\nTotal Meter Unit Amount, unit @ 180 and charges Rs. 997.5\nNet Bill Amount --  Rs.1297.5\nNet Bill Amount -- Rs.1298",
        error: false,
      },
      {
        label: "Above 250 units",
        sample: ["Typed values: Aman | 300"],
        output:
          "Electricity Bill Calculator\n----------------------------------------\nEnter Details ---\nEnter Customer Name--Aman\nEnter Units--300\n----------------------------------------\n----------------------------------------\nElectricity Bill Calculator\n----------------------------------------\nCustomer Name --- Aman\nUnits --- 300 units\n----------------------------------------\nCategory 1 (50) @4.25 -- Rs. 212.5\nCategory 2 (100) @5.75 -- Rs. 575.0\nCategory 3 (100) @7.00 -- Rs. 700.0\nCategory 4 (50) @8.25 -- Rs. 412.5\n\nMeter Charge  @ 300 - Rs.400\n----------------------------------------\nTotal Meter Unit Amount, unit @ 300 and charges Rs. 1900.0\nNet Bill Amount --  Rs.2300.0\nNet Bill Amount -- Rs.2300",
        error: false,
      },
      {
        label: "Negative units",
        sample: ["Typed values: Aman | -5"],
        output:
          "Electricity Bill Calculator\n----------------------------------------\nEnter Details ---\nEnter Customer Name--Aman\nEnter Units---5\n----------------------------------------\n----------------------------------------\nElectricity Bill Calculator\n----------------------------------------\nCustomer Name --- Aman\nUnits --- -5 units\n----------------------------------------\nCategory 1 (0) @4.25 -- Rs. 0.0\nCategory 2 (0) @5.75 -- Rs. 0.0\nCategory 3 (0) @7.00 -- Rs. 0.0\nCategory 4 (0) @8.25 -- Rs. 0.0\n\nMeter Charge  @ -5 - Rs.0\n----------------------------------------\nTotal Meter Unit Amount, unit @ -5 and charges Rs. 0.0\nNet Bill Amount --  Rs.0.0\nNet Bill Amount -- Rs.0",
        error: false,
      },
    ],
  },
  {
    number: 2,
    title: "Single-digit sum of a 5-digit number",
    topic: "Numbers & Loops",
    difficulty: "Beginner",
    description: "Adds digits repeatedly until one digit remains.",
    question: "Accept a 5-digit number and reduce it to a single-digit sum.",
    filename: "Assignment2.py",
    note: "Captured from a real run on Linux. Windows keypresses (msvcrt) were simulated.",
    code: 'import os\r\nimport msvcrt\r\nn = None\r\nwhile(True):\r\n    os.system("cls")\r\n    n= int(input("Enter a 5 digit No --- "))\r\n    if len(str(n))!=5:\r\n        print("You enter wrong input please Reenter")\r\n        msvcrt.getch()\r\n    else:\r\n        break\r\ns=tmp=n\r\nwhile(True):\r\n    n=s\r\n    s=0 \r\n    while(n>0):\r\n        s=s+(n%10)\r\n        n=n//10\r\n    if len(str(s)) == 1:\r\n        break\r\nprint(f"Sum of {tmp}  digits are --- {s}")',
    cases: [
      {
        label: "Valid 5-digit number",
        sample: ["Typed values: 98765"],
        output: "Enter a 5 digit No --- 98765\nSum of 98765  digits are --- 8",
        error: false,
      },
      {
        label: "Wrong length, then re-entered",
        sample: ["Keys pressed: x", "Typed values: 123 | 98765"],
        output:
          "Enter a 5 digit No --- 123\nYou enter wrong input please Reenter\n\nEnter a 5 digit No --- 98765\nSum of 98765  digits are --- 8",
        error: false,
      },
    ],
  },
  {
    number: 3,
    title: "Number property calculator",
    topic: "Numbers & Loops",
    difficulty: "Intermediate",
    description:
      "Menu to test prime, perfect, Armstrong and palindrome numbers.",
    question:
      "Build a menu that checks whether a number is prime, perfect, Armstrong or a palindrome.",
    filename: "Assignment3.py",
    note: "Captured from a real run on Linux. Windows keypresses (msvcrt) were simulated. Screen clears appear as blank lines.",
    code: 'import os \r\nimport msvcrt\r\ndef primeNumber():\r\n    os.system("cls")\r\n    print("Prime Number Calculator --")\r\n    n=int(input("Enter Your Number--"))\r\n    c = 0\r\n    i = 2\r\n    while(i <= n):\r\n        if n % i == 0:\r\n            c = c + 1\r\n        i = i + 1\r\n    if c == 1:\r\n        print(f"\\nNumber {n} is Prime Number\\n")\r\n    else:\r\n        print(f"\\nNumber {n} is Not Prime Number\\n")\r\n\r\ndef perfectNumber():\r\n    os.system("cls")\r\n    print("Perfect Number Calculator --")\r\n    n=int(input("Enter Your Number--"))\r\n    c = 0\r\n    i = 1\r\n    while(i <= (n // 2)):\r\n        if n % i == 0:\r\n            c = c + i\r\n        i = i + 1\r\n    if c == n:\r\n        print(f"\\nNumber {n} is Perfect\\n")\r\n    else:\r\n        print(f"\\nNumber {n} is Not Perfect\\n")\r\n\r\ndef armstrongNumber():\r\n    os.system("cls")\r\n    print("Armstrong Number Calculator --")\r\n    n=int(input("Enter Your Number--"))\r\n    c = 0\r\n    tmp = n\r\n    while(n > 0):\r\n        c = c+((n % 10) ** (len(str(tmp))))\r\n        n = n // 10\r\n    if c == tmp:\r\n        print(f"\\nNumber {tmp} is Armstrong Number\\n")\r\n    else:\r\n        print(f"\\nNumber {tmp} is Not Armstrong Number\\n")\r\n\r\ndef palindromeNumber():\r\n    os.system("cls")\r\n    print("Palindrome Number Calculator --")\r\n    n=int(input("Enter Your Number--"))\r\n    print(f"\\nNumber {n} is Palindrome\\n " if str(n) == (str(n)[::-1])else f"\\nNumber {n} is Not Palindrome\\n")\r\n\r\ndef MainModule():\r\n    os.system("cls")\r\n    print("Number Calculator -- ")\r\n    print("1.Prime Number")\r\n    print("2.Perfect Number")\r\n    print("3.Armstrong Number")\r\n    print("4.Palindrome Number")\r\n    print("5.Exit")\r\n    print("Enter Your Choice..")\r\n    c = msvcrt.getch().decode()\r\n    if c == "1":\r\n        primeNumber()\r\n    elif c == "2":\r\n        perfectNumber()\r\n    elif c == "3":\r\n        armstrongNumber()\r\n    elif c == "4":\r\n        palindromeNumber()\r\n    elif c == "5":\r\n        pass\r\n    print("\\nDo You Want to Continue..Press 1 Else Any Key")\r\n    c = msvcrt.getch().decode()\r\n    if(c == "1"):\r\n        MainModule()\r\nMainModule()\r\n    \r\n\r\n',
    cases: [
      {
        label: "Prime number",
        sample: ["Keys pressed: 1, 0", "Typed values: 7"],
        output:
          "Number Calculator -- \n1.Prime Number\n2.Perfect Number\n3.Armstrong Number\n4.Palindrome Number\n5.Exit\nEnter Your Choice..\n\nPrime Number Calculator --\nEnter Your Number--7\n\nNumber 7 is Prime Number\n\n\nDo You Want to Continue..Press 1 Else Any Key",
        error: false,
      },
      {
        label: "Not prime",
        sample: ["Keys pressed: 1, 0", "Typed values: 8"],
        output:
          "Number Calculator -- \n1.Prime Number\n2.Perfect Number\n3.Armstrong Number\n4.Palindrome Number\n5.Exit\nEnter Your Choice..\n\nPrime Number Calculator --\nEnter Your Number--8\n\nNumber 8 is Not Prime Number\n\n\nDo You Want to Continue..Press 1 Else Any Key",
        error: false,
      },
      {
        label: "Perfect number",
        sample: ["Keys pressed: 2, 0", "Typed values: 6"],
        output:
          "Number Calculator -- \n1.Prime Number\n2.Perfect Number\n3.Armstrong Number\n4.Palindrome Number\n5.Exit\nEnter Your Choice..\n\nPerfect Number Calculator --\nEnter Your Number--6\n\nNumber 6 is Perfect\n\n\nDo You Want to Continue..Press 1 Else Any Key",
        error: false,
      },
      {
        label: "Not perfect",
        sample: ["Keys pressed: 2, 0", "Typed values: 8"],
        output:
          "Number Calculator -- \n1.Prime Number\n2.Perfect Number\n3.Armstrong Number\n4.Palindrome Number\n5.Exit\nEnter Your Choice..\n\nPerfect Number Calculator --\nEnter Your Number--8\n\nNumber 8 is Not Perfect\n\n\nDo You Want to Continue..Press 1 Else Any Key",
        error: false,
      },
      {
        label: "Armstrong number",
        sample: ["Keys pressed: 3, 0", "Typed values: 153"],
        output:
          "Number Calculator -- \n1.Prime Number\n2.Perfect Number\n3.Armstrong Number\n4.Palindrome Number\n5.Exit\nEnter Your Choice..\n\nArmstrong Number Calculator --\nEnter Your Number--153\n\nNumber 153 is Armstrong Number\n\n\nDo You Want to Continue..Press 1 Else Any Key",
        error: false,
      },
      {
        label: "Not Armstrong",
        sample: ["Keys pressed: 3, 0", "Typed values: 123"],
        output:
          "Number Calculator -- \n1.Prime Number\n2.Perfect Number\n3.Armstrong Number\n4.Palindrome Number\n5.Exit\nEnter Your Choice..\n\nArmstrong Number Calculator --\nEnter Your Number--123\n\nNumber 123 is Not Armstrong Number\n\n\nDo You Want to Continue..Press 1 Else Any Key",
        error: false,
      },
      {
        label: "Palindrome",
        sample: ["Keys pressed: 4, 0", "Typed values: 121"],
        output:
          "Number Calculator -- \n1.Prime Number\n2.Perfect Number\n3.Armstrong Number\n4.Palindrome Number\n5.Exit\nEnter Your Choice..\n\nPalindrome Number Calculator --\nEnter Your Number--121\n\nNumber 121 is Palindrome\n \n\nDo You Want to Continue..Press 1 Else Any Key",
        error: false,
      },
      {
        label: "Not palindrome",
        sample: ["Keys pressed: 4, 0", "Typed values: 123"],
        output:
          "Number Calculator -- \n1.Prime Number\n2.Perfect Number\n3.Armstrong Number\n4.Palindrome Number\n5.Exit\nEnter Your Choice..\n\nPalindrome Number Calculator --\nEnter Your Number--123\n\nNumber 123 is Not Palindrome\n\n\nDo You Want to Continue..Press 1 Else Any Key",
        error: false,
      },
      {
        label: "Exit",
        sample: ["Keys pressed: 5, 0"],
        output:
          "Number Calculator -- \n1.Prime Number\n2.Perfect Number\n3.Armstrong Number\n4.Palindrome Number\n5.Exit\nEnter Your Choice..\n\nDo You Want to Continue..Press 1 Else Any Key",
        error: false,
      },
      {
        label: "Invalid choice",
        sample: ["Keys pressed: 9, 0"],
        output:
          "Number Calculator -- \n1.Prime Number\n2.Perfect Number\n3.Armstrong Number\n4.Palindrome Number\n5.Exit\nEnter Your Choice..\n\nDo You Want to Continue..Press 1 Else Any Key",
        error: false,
      },
      {
        label: "Press 1 to continue, then stop",
        sample: ["Keys pressed: 1, 1, 1, 0", "Typed values: 7 | 7"],
        output:
          "Number Calculator -- \n1.Prime Number\n2.Perfect Number\n3.Armstrong Number\n4.Palindrome Number\n5.Exit\nEnter Your Choice..\n\nPrime Number Calculator --\nEnter Your Number--7\n\nNumber 7 is Prime Number\n\n\nDo You Want to Continue..Press 1 Else Any Key\n\nNumber Calculator -- \n1.Prime Number\n2.Perfect Number\n3.Armstrong Number\n4.Palindrome Number\n5.Exit\nEnter Your Choice..\n\nPrime Number Calculator --\nEnter Your Number--7\n\nNumber 7 is Prime Number\n\n\nDo You Want to Continue..Press 1 Else Any Key",
        error: false,
      },
    ],
  },
  {
    number: 4,
    title: "String operations menu",
    topic: "Strings",
    difficulty: "Intermediate",
    description: "Case conversions, word lengths and word count.",
    question: "Create a menu that performs different operations on a string.",
    filename: "Assignment4.py",
    note: "Captured from a real run on Linux. Windows keypresses (msvcrt) were simulated. Screen clears appear as blank lines.",
    code: 'import msvcrt as mv\r\nimport os\r\nstr = "hello my name is Harshita & Diya"\r\n\r\n\r\ndef showString(str):\r\n    os.system("cls")\r\n    print("Show Original String Module -- \\n\\n")\r\n    print(f"String is -- {str}\\n")\r\n\r\ndef upperCase(str):\r\n    os.system("cls")\r\n    print("\\n Convert all data into uppercase")\r\n    print(f"\\nString is -- {str} \\n")\r\n    print("After Conversion into UpperCase --\\n")\r\n    print(f"String is -- {str.upper()}")\r\n\r\n\r\ndef lowerCase(str):\r\n    os.system("cls")\r\n    print("\\n Convert all data into lowercase")\r\n    print(f"\\nString is -- {str} \\n")\r\n    print("After Conversion into lowerCase --\\n")\r\n    print(f"String is -- {str.lower()}")\r\n\r\ndef convertFirstUpper(str):\r\n    os.system("cls")\r\n    print("\\n Convert First Letter into Uppercase")\r\n    print(f"\\nString is -- {str} \\n")\r\n    print("After Conversion into First Letter Upper --\\n")\r\n    s = list(str.lower())\r\n    s[0] = s[0].upper()\r\n    s = "".join(s)\r\n    print(f"String is -- {s}")\r\n\r\ndef convertFirstLetterofEachUpper(str):\r\n    os.system("cls")\r\n    print("\\n Convert First Letter of Each word into Uppercase")\r\n    print(f"\\nString is -- {str} \\n")\r\n    print("After Conversion into First Letter of each word into Upper --\\n")\r\n    s = list(str)\r\n    for i in range(len(s)):\r\n        if i == 0 or s[i-1] == \' \':\r\n            s[i] = s[i].upper()\r\n    s = "".join(s)\r\n    print(f"String is -- {s}")\r\n\r\ndef convertLastLetterofEachUpper(str):\r\n    os.system("cls")\r\n    print("\\n Convert Last Letter of Each word into Uppercase")\r\n    print(f"\\nString is -- {str} \\n")\r\n    print("After Conversion into Last Letter of each word into Upper --\\n")\r\n    s = list(str)\r\n    for i in range(len(s)):\r\n        if i == len(s)-1 or s[i+1] == \' \':\r\n            s[i] = s[i].upper()\r\n    s = "".join(s)\r\n    print(f"String is -- {s}")  \r\n    \r\ndef convertToggleCase(str):\r\n    os.system("cls")\r\n    print("\\n Convert into Toggle Case")\r\n    print(f"\\nString is -- {str} \\n")\r\n    print("After Conversion into Toggle Case --\\n")\r\n    s = list(str)\r\n    for i in range(len(s)):\r\n        if ord(s[i]) >= 65 and ord(s[i]) <= 90:\r\n            s[i] = s[i].lower()\r\n        else:\r\n            s[i] = s[i].upper()\r\n    s = "".join(s)\r\n    print(f"String is -- {s}")\r\n\r\ndef FindMaxMinLength(str):\r\n    os.system("cls")\r\n    print("\\n Find Max and Min Length of Words")\r\n    print(f"\\nString is -- {str} \\n")\r\n    print("Print Max and MIN Length of words in string --\\n")\r\n    s=str.split(" ")\r\n    mi= mx = len(s[0])\r\n    for i in s:\r\n        if len(i) > mx:\r\n            mx=len(i)\r\n        if len(i) < mi:\r\n            mi=len(i)\r\n    print(f"Max Length is -- {mx}")\r\n    print(f"Min Length is -- {mi}")    \r\n    \r\n\r\ndef FindNumOfWords(str):\r\n    os.system("cls")\r\n    print("\\n Find Length of Words")\r\n    print(f"\\nString is -- {str} \\n")\r\n    print("Print Length of words in string --\\n")\r\n    l = str.count(" ")+ 1\r\n    \r\n    print(f"Number of words in string is -- {l}")      \r\n\r\ndef MainModule():\r\n    os.system("cls")\r\n    print("-----String Operations-----\\n")\r\n    print("s. Show Original")\r\n    print("a. Convert all data into uppercase")\r\n    print("b. Convert all data into lowercase")\r\n    print("c. Convert first letter into upper case")\r\n    print("d. Convert first letter of each word into capital letter")\r\n    print("e. Convert last letter of each word into capital letter")\r\n    print("f. Convert into toggle case")\r\n    print("g. Print max and min length ")\r\n    print("h. Find number of words from string ")\r\n    print("Choose Any One of Them...")\r\n    c = mv.getch().decode().lower()\r\n    \r\n    if c == \'a\':\r\n        upperCase(str)\r\n    elif c == \'b\':\r\n        lowerCase(str)\r\n    elif c == \'s\':\r\n        showString(str)\r\n    elif c == \'c\':\r\n        convertFirstUpper(str)\r\n    elif c == \'d\':\r\n        convertFirstLetterofEachUpper(str)\r\n    elif c == \'e\':\r\n        convertLastLetterofEachUpper(str)\r\n    elif c == \'f\':\r\n        convertToggleCase(str)\r\n    elif c == \'g\':\r\n        FindMaxMinLength(str)\r\n    elif c == \'h\':\r\n        FindNumOfWords(str)\r\n\r\n\r\n    print("Do you want to continue.. Press 1 else any key..")\r\n    c = mv.getch().decode()\r\n    if c == \'1\':\r\n        MainModule()\r\n\r\nMainModule()        ',
    cases: [
      {
        label: "Show original",
        sample: ["Keys pressed: s, 0"],
        output:
          "-----String Operations-----\n\ns. Show Original\na. Convert all data into uppercase\nb. Convert all data into lowercase\nc. Convert first letter into upper case\nd. Convert first letter of each word into capital letter\ne. Convert last letter of each word into capital letter\nf. Convert into toggle case\ng. Print max and min length \nh. Find number of words from string \nChoose Any One of Them...\n\nShow Original String Module -- \n\n\nString is -- hello my name is Harshita & Diya\n\nDo you want to continue.. Press 1 else any key..",
        error: false,
      },
      {
        label: "Uppercase",
        sample: ["Keys pressed: a, 0"],
        output:
          "-----String Operations-----\n\ns. Show Original\na. Convert all data into uppercase\nb. Convert all data into lowercase\nc. Convert first letter into upper case\nd. Convert first letter of each word into capital letter\ne. Convert last letter of each word into capital letter\nf. Convert into toggle case\ng. Print max and min length \nh. Find number of words from string \nChoose Any One of Them...\n\n\n Convert all data into uppercase\n\nString is -- hello my name is Harshita & Diya \n\nAfter Conversion into UpperCase --\n\nString is -- HELLO MY NAME IS HARSHITA & DIYA\nDo you want to continue.. Press 1 else any key..",
        error: false,
      },
      {
        label: "Lowercase",
        sample: ["Keys pressed: b, 0"],
        output:
          "-----String Operations-----\n\ns. Show Original\na. Convert all data into uppercase\nb. Convert all data into lowercase\nc. Convert first letter into upper case\nd. Convert first letter of each word into capital letter\ne. Convert last letter of each word into capital letter\nf. Convert into toggle case\ng. Print max and min length \nh. Find number of words from string \nChoose Any One of Them...\n\n\n Convert all data into lowercase\n\nString is -- hello my name is Harshita & Diya \n\nAfter Conversion into lowerCase --\n\nString is -- hello my name is harshita & diya\nDo you want to continue.. Press 1 else any key..",
        error: false,
      },
      {
        label: "First letter capital",
        sample: ["Keys pressed: c, 0"],
        output:
          "-----String Operations-----\n\ns. Show Original\na. Convert all data into uppercase\nb. Convert all data into lowercase\nc. Convert first letter into upper case\nd. Convert first letter of each word into capital letter\ne. Convert last letter of each word into capital letter\nf. Convert into toggle case\ng. Print max and min length \nh. Find number of words from string \nChoose Any One of Them...\n\n\n Convert First Letter into Uppercase\n\nString is -- hello my name is Harshita & Diya \n\nAfter Conversion into First Letter Upper --\n\nString is -- Hello my name is harshita & diya\nDo you want to continue.. Press 1 else any key..",
        error: false,
      },
      {
        label: "Each word's first letter",
        sample: ["Keys pressed: d, 0"],
        output:
          "-----String Operations-----\n\ns. Show Original\na. Convert all data into uppercase\nb. Convert all data into lowercase\nc. Convert first letter into upper case\nd. Convert first letter of each word into capital letter\ne. Convert last letter of each word into capital letter\nf. Convert into toggle case\ng. Print max and min length \nh. Find number of words from string \nChoose Any One of Them...\n\n\n Convert First Letter of Each word into Uppercase\n\nString is -- hello my name is Harshita & Diya \n\nAfter Conversion into First Letter of each word into Upper --\n\nString is -- Hello My Name Is Harshita & Diya\nDo you want to continue.. Press 1 else any key..",
        error: false,
      },
      {
        label: "Each word's last letter",
        sample: ["Keys pressed: e, 0"],
        output:
          "-----String Operations-----\n\ns. Show Original\na. Convert all data into uppercase\nb. Convert all data into lowercase\nc. Convert first letter into upper case\nd. Convert first letter of each word into capital letter\ne. Convert last letter of each word into capital letter\nf. Convert into toggle case\ng. Print max and min length \nh. Find number of words from string \nChoose Any One of Them...\n\n\n Convert Last Letter of Each word into Uppercase\n\nString is -- hello my name is Harshita & Diya \n\nAfter Conversion into Last Letter of each word into Upper --\n\nString is -- hellO mY namE iS HarshitA & DiyA\nDo you want to continue.. Press 1 else any key..",
        error: false,
      },
      {
        label: "Toggle case",
        sample: ["Keys pressed: f, 0"],
        output:
          "-----String Operations-----\n\ns. Show Original\na. Convert all data into uppercase\nb. Convert all data into lowercase\nc. Convert first letter into upper case\nd. Convert first letter of each word into capital letter\ne. Convert last letter of each word into capital letter\nf. Convert into toggle case\ng. Print max and min length \nh. Find number of words from string \nChoose Any One of Them...\n\n\n Convert into Toggle Case\n\nString is -- hello my name is Harshita & Diya \n\nAfter Conversion into Toggle Case --\n\nString is -- HELLO MY NAME IS hARSHITA & dIYA\nDo you want to continue.. Press 1 else any key..",
        error: false,
      },
      {
        label: "Max and min length",
        sample: ["Keys pressed: g, 0"],
        output:
          "-----String Operations-----\n\ns. Show Original\na. Convert all data into uppercase\nb. Convert all data into lowercase\nc. Convert first letter into upper case\nd. Convert first letter of each word into capital letter\ne. Convert last letter of each word into capital letter\nf. Convert into toggle case\ng. Print max and min length \nh. Find number of words from string \nChoose Any One of Them...\n\n\n Find Max and Min Length of Words\n\nString is -- hello my name is Harshita & Diya \n\nPrint Max and MIN Length of words in string --\n\nMax Length is -- 8\nMin Length is -- 1\nDo you want to continue.. Press 1 else any key..",
        error: false,
      },
      {
        label: "Number of words",
        sample: ["Keys pressed: h, 0"],
        output:
          "-----String Operations-----\n\ns. Show Original\na. Convert all data into uppercase\nb. Convert all data into lowercase\nc. Convert first letter into upper case\nd. Convert first letter of each word into capital letter\ne. Convert last letter of each word into capital letter\nf. Convert into toggle case\ng. Print max and min length \nh. Find number of words from string \nChoose Any One of Them...\n\n\n Find Length of Words\n\nString is -- hello my name is Harshita & Diya \n\nPrint Length of words in string --\n\nNumber of words in string is -- 7\nDo you want to continue.. Press 1 else any key..",
        error: false,
      },
      {
        label: "Invalid choice",
        sample: ["Keys pressed: 9, 0"],
        output:
          "-----String Operations-----\n\ns. Show Original\na. Convert all data into uppercase\nb. Convert all data into lowercase\nc. Convert first letter into upper case\nd. Convert first letter of each word into capital letter\ne. Convert last letter of each word into capital letter\nf. Convert into toggle case\ng. Print max and min length \nh. Find number of words from string \nChoose Any One of Them...\nDo you want to continue.. Press 1 else any key..",
        error: false,
      },
      {
        label: "Press 1 to continue, then stop",
        sample: ["Keys pressed: s, 1, s, 0"],
        output:
          "-----String Operations-----\n\ns. Show Original\na. Convert all data into uppercase\nb. Convert all data into lowercase\nc. Convert first letter into upper case\nd. Convert first letter of each word into capital letter\ne. Convert last letter of each word into capital letter\nf. Convert into toggle case\ng. Print max and min length \nh. Find number of words from string \nChoose Any One of Them...\n\nShow Original String Module -- \n\n\nString is -- hello my name is Harshita & Diya\n\nDo you want to continue.. Press 1 else any key..\n\n-----String Operations-----\n\ns. Show Original\na. Convert all data into uppercase\nb. Convert all data into lowercase\nc. Convert first letter into upper case\nd. Convert first letter of each word into capital letter\ne. Convert last letter of each word into capital letter\nf. Convert into toggle case\ng. Print max and min length \nh. Find number of words from string \nChoose Any One of Them...\n\nShow Original String Module -- \n\n\nString is -- hello my name is Harshita & Diya\n\nDo you want to continue.. Press 1 else any key..",
        error: false,
      },
    ],
  },
  {
    number: 5,
    title: "Six number and star patterns",
    topic: "Patterns",
    difficulty: "Intermediate",
    description: "Prints one of six patterns chosen from a menu.",
    question: "Print six different patterns using nested loops.",
    filename: "Assignment5.py",
    note: "Captured from a real run on Linux. Windows keypresses (msvcrt) were simulated. Screen clears appear as blank lines.",
    code: 'import os\r\nimport msvcrt\r\ndef Pattern1(N):\r\n    os.system("cls")\r\n    X = 1\r\n    print("Print Pattern 1\\n")\r\n    for i in range(1,N+1):\r\n        X = i\r\n        for j in range(1,N+1):\r\n            print(f"{X} ",end = "")\r\n            X = X+1 if j < (N+i-1) else X-1\r\n        print()\r\n\r\ndef Pattern2(N):\r\n    os.system("cls")\r\n    print("Print Pattern 2\\n")\r\n    for i in range(1,N+1):\r\n        for j in range(1,i+1):\r\n            print(f"{j} ",end = "")\r\n        print()\r\n\r\ndef Pattern3(N):\r\n    os.system("cls")\r\n    print("Print Pattern 3\\n")\r\n    for i in range(1,N+1):\r\n        print(" "*(N-i),end="")\r\n        for j in range(1,i+1):\r\n            print(f"{j} ",end = "")\r\n        print()\r\n\r\ndef Pattern4(N):\r\n    os.system("cls")\r\n    print("Print Pattern 4\\n")\r\n    for i in range(1,N+1):\r\n        X = 1\r\n        for j in range(1,N+N):\r\n            print(f"{X} " if j <= i or j >= (N+N-i) else "  ",end="")\r\n            X = X+1 if j < i else X-1 if j >= (N+N-i) else X\r\n        print()\r\n\r\ndef Pattern5(N):\r\n    os.system("cls")\r\n    print("Print Pattern 5\\n")\r\n    X = N\r\n    for i in range(1,N+N):\r\n        for j in range(1,X+1):\r\n           print(f"{j} ",end="")\r\n        X = X-1 if i < N else X+1\r\n        print()\r\n\r\ndef Pattern6(N):\r\n    os.system("cls")\r\n    print("Print Pattern 6\\n")\r\n    X = 1\r\n    S = N - 1\r\n    for i in range(1,N+N):\r\n        print(" " * S,end="")\r\n        for j in range(1,X+1):\r\n           print(f"X ",end="")\r\n        X = X+1 if i < N else X-1\r\n        S = S-1 if i < N else S+1\r\n        print()\r\n\r\ndef Mainmenu():\r\n    os.system("cls")\r\n    print("Pattern Printer Application")\r\n    print("1.Pattern 1 ")\r\n    print("2.Pattern 2 ")\r\n    print("3.Pattern 3 ")\r\n    print("4.Pattern 4 ")\r\n    print("5.Pattern 5 ")\r\n    print("6.Pattern 6 ")\r\n    print("7.Exit")\r\n    c = msvcrt.getch().decode()\r\n    if c == "1":\r\n        Pattern1(5)\r\n    elif c == "2":\r\n        Pattern2(5)\r\n    elif c == "3":\r\n        Pattern3(5)\r\n    elif c == "4":\r\n        Pattern4(5)\r\n    elif c == "5":\r\n        Pattern5(5)\r\n    elif c == "6":\r\n        Pattern6(5)\r\n    elif c == "7":\r\n        pass\r\n    print("\\nDo You Want to Continue.. Press 1 else any key")\r\n    c = msvcrt.getch().decode()\r\n    if c == "1":\r\n        Mainmenu()\r\nMainmenu()',
    cases: [
      {
        label: "Pattern 1",
        sample: ["Keys pressed: 1, 0"],
        output:
          "Pattern Printer Application\n1.Pattern 1 \n2.Pattern 2 \n3.Pattern 3 \n4.Pattern 4 \n5.Pattern 5 \n6.Pattern 6 \n7.Exit\n\nPrint Pattern 1\n\n1 2 3 4 5 \n2 3 4 5 6 \n3 4 5 6 7 \n4 5 6 7 8 \n5 6 7 8 9 \n\nDo You Want to Continue.. Press 1 else any key",
        error: false,
      },
      {
        label: "Pattern 2",
        sample: ["Keys pressed: 2, 0"],
        output:
          "Pattern Printer Application\n1.Pattern 1 \n2.Pattern 2 \n3.Pattern 3 \n4.Pattern 4 \n5.Pattern 5 \n6.Pattern 6 \n7.Exit\n\nPrint Pattern 2\n\n1 \n1 2 \n1 2 3 \n1 2 3 4 \n1 2 3 4 5 \n\nDo You Want to Continue.. Press 1 else any key",
        error: false,
      },
      {
        label: "Pattern 3",
        sample: ["Keys pressed: 3, 0"],
        output:
          "Pattern Printer Application\n1.Pattern 1 \n2.Pattern 2 \n3.Pattern 3 \n4.Pattern 4 \n5.Pattern 5 \n6.Pattern 6 \n7.Exit\n\nPrint Pattern 3\n\n    1 \n   1 2 \n  1 2 3 \n 1 2 3 4 \n1 2 3 4 5 \n\nDo You Want to Continue.. Press 1 else any key",
        error: false,
      },
      {
        label: "Pattern 4",
        sample: ["Keys pressed: 4, 0"],
        output:
          "Pattern Printer Application\n1.Pattern 1 \n2.Pattern 2 \n3.Pattern 3 \n4.Pattern 4 \n5.Pattern 5 \n6.Pattern 6 \n7.Exit\n\nPrint Pattern 4\n\n1               1 \n1 2           2 1 \n1 2 3       3 2 1 \n1 2 3 4   4 3 2 1 \n1 2 3 4 5 4 3 2 1 \n\nDo You Want to Continue.. Press 1 else any key",
        error: false,
      },
      {
        label: "Pattern 5",
        sample: ["Keys pressed: 5, 0"],
        output:
          "Pattern Printer Application\n1.Pattern 1 \n2.Pattern 2 \n3.Pattern 3 \n4.Pattern 4 \n5.Pattern 5 \n6.Pattern 6 \n7.Exit\n\nPrint Pattern 5\n\n1 2 3 4 5 \n1 2 3 4 \n1 2 3 \n1 2 \n1 \n1 2 \n1 2 3 \n1 2 3 4 \n1 2 3 4 5 \n\nDo You Want to Continue.. Press 1 else any key",
        error: false,
      },
      {
        label: "Pattern 6",
        sample: ["Keys pressed: 6, 0"],
        output:
          "Pattern Printer Application\n1.Pattern 1 \n2.Pattern 2 \n3.Pattern 3 \n4.Pattern 4 \n5.Pattern 5 \n6.Pattern 6 \n7.Exit\n\nPrint Pattern 6\n\n    X \n   X X \n  X X X \n X X X X \nX X X X X \n X X X X \n  X X X \n   X X \n    X \n\nDo You Want to Continue.. Press 1 else any key",
        error: false,
      },
      {
        label: "Exit",
        sample: ["Keys pressed: 7, 0"],
        output:
          "Pattern Printer Application\n1.Pattern 1 \n2.Pattern 2 \n3.Pattern 3 \n4.Pattern 4 \n5.Pattern 5 \n6.Pattern 6 \n7.Exit\n\nDo You Want to Continue.. Press 1 else any key",
        error: false,
      },
      {
        label: "Invalid choice",
        sample: ["Keys pressed: 9, 0"],
        output:
          "Pattern Printer Application\n1.Pattern 1 \n2.Pattern 2 \n3.Pattern 3 \n4.Pattern 4 \n5.Pattern 5 \n6.Pattern 6 \n7.Exit\n\nDo You Want to Continue.. Press 1 else any key",
        error: false,
      },
      {
        label: "Press 1 to continue, then stop",
        sample: ["Keys pressed: 1, 1, 1, 0"],
        output:
          "Pattern Printer Application\n1.Pattern 1 \n2.Pattern 2 \n3.Pattern 3 \n4.Pattern 4 \n5.Pattern 5 \n6.Pattern 6 \n7.Exit\n\nPrint Pattern 1\n\n1 2 3 4 5 \n2 3 4 5 6 \n3 4 5 6 7 \n4 5 6 7 8 \n5 6 7 8 9 \n\nDo You Want to Continue.. Press 1 else any key\n\nPattern Printer Application\n1.Pattern 1 \n2.Pattern 2 \n3.Pattern 3 \n4.Pattern 4 \n5.Pattern 5 \n6.Pattern 6 \n7.Exit\n\nPrint Pattern 1\n\n1 2 3 4 5 \n2 3 4 5 6 \n3 4 5 6 7 \n4 5 6 7 8 \n5 6 7 8 9 \n\nDo You Want to Continue.. Press 1 else any key",
        error: false,
      },
    ],
  },
  {
    number: 6,
    title: "Column patterns from lists",
    topic: "Patterns",
    difficulty: "Intermediate",
    description: "Draws list values as columns of numbers and X marks.",
    question: "Print patterns based on the values stored in a list.",
    filename: "Assignment6.py",
    note: "Captured from a real run on Linux.",
    code: 'l = [5,7,3,2,1]\r\no = [0,0,0,0,0]\r\nm =  max(l)\r\nprint(l)\r\nprint("-" * (len(l)*3))\r\nfor i in range(1,m+1):\r\n    d=0\r\n    for j in range(0,len(l)):\r\n        print(str(i) + "" if i<=l[j] else " ", end="  ")\r\n        o[j] = o[j] + i if i <= l[j] else o[j]\r\n    print()\r\nprint("-" * (len(l) *3))\r\nprint(o)\r\n \r\nprint()\r\nl=[1,2,4,5,3,6]\r\nm = max(l)\r\nprint(l)\r\nfor i in range(1,m+1):\r\n    for j in range(len(l)):\r\n        print("X" if i>(m-l[j]) else " ",end="  ")\r\n    print()',
    cases: [
      {
        label: "Sample run",
        sample: [],
        output:
          "[5, 7, 3, 2, 1]\n---------------\n1  1  1  1  1  \n2  2  2  2     \n3  3  3        \n4  4           \n5  5           \n   6           \n   7           \n---------------\n[15, 28, 6, 3, 1]\n\n[1, 2, 4, 5, 3, 6]\n               X  \n         X     X  \n      X  X     X  \n      X  X  X  X  \n   X  X  X  X  X  \nX  X  X  X  X  X  ",
        error: false,
      },
    ],
  },
  {
    number: 7,
    title: "Move zeros to the end",
    topic: "Lists",
    difficulty: "Beginner",
    description: "Shifts zeros in a list to the end.",
    question:
      "Move every zero in a list to the end while keeping the order of other elements.",
    filename: "Assignment7.py",
    note: "Captured from a real run on Linux.",
    code: 'l=[1,5,0,4,5,0,-1,0,7,-1]\r\nprint("Original List Elements -- \\n")\r\nprint(l)\r\nfor i in range(0,len(l)):\r\n    if l[i]==0:\r\n        t=l[i]\r\n        for j in range(i,len(l)-1):\r\n             l[j] = l[j+1]\r\n        l[len(l)-1] = t\r\nprint("\\n After Shifting Zeroes to end ,elements are --\\n")\r\nprint(l)',
    cases: [
      {
        label: "Sample run",
        sample: [],
        output:
          "Original List Elements -- \n\n[1, 5, 0, 4, 5, 0, -1, 0, 7, -1]\n\n After Shifting Zeroes to end ,elements are --\n\n[1, 5, 4, 5, -1, 7, -1, 0, 0, 0]",
        error: false,
      },
    ],
  },
  {
    number: 8,
    title: "Reverse each word",
    topic: "Strings",
    difficulty: "Beginner",
    description: "Reverses the letters of each word, keeping word order.",
    question:
      "Reverse every word in its position, with and without a predefined function.",
    filename: "Assignment8.py",
    note: "Captured from a real run on Linux.",
    code: 's = "Hello my name is Diya khatwani "\r\nprint("Original String --\\n")\r\nprint(s)\r\nprint("\\nReverse All Words Available in their Position with Predefine functions--\\n")\r\nt = s.split(" ")\r\ns2=[]\r\nfor i in t:\r\n    s1=list(i)\r\n    s1=reversed(s1)\r\n    s2.append("".join(s1))\r\nrevString = " ".join(s2)\r\nprint(f"\\nString is -- {revString}\\n")\r\n\r\nprint("\\nReverse All Words Available in their Position without Predefine functions--\\n")\r\nt = s.split(" ")\r\ns2=[]\r\nfor i in range(len(t)):\r\n    t[i]=t[i][::-1]\r\nrevString = " ".join(t)\r\nprint(f"\\nString is -- {revString}\\n")\r\n\r\n',
    cases: [
      {
        label: "Sample run",
        sample: [],
        output:
          "Original String --\n\nHello my name is Diya khatwani \n\nReverse All Words Available in their Position with Predefine functions--\n\n\nString is -- olleH ym eman si ayiD inawtahk \n\n\nReverse All Words Available in their Position without Predefine functions--\n\n\nString is -- olleH ym eman si ayiD inawtahk ",
        error: false,
      },
    ],
  },
  {
    number: 9,
    title: "Rotate a list by K",
    topic: "Lists",
    difficulty: "Beginner",
    description: "Rotates a list left by K positions.",
    question: "Rotate the elements of a list by K positions.",
    filename: "Assignment9.py",
    note: "Captured from a real run on Linux.",
    code: 'l=[1,2,3,4,5,6,7,8,9,10]\r\nprint("original List -- \\n")\r\nprint(l)\r\nk = 4\r\nfor i in range(1,k+1):\r\n    t=l[0]\r\n    for j in range(0,len(l)-1):\r\n        l[j]=l[j+1]\r\n    l[len(l)-1]=t\r\n\r\nprint("After Reverse K Elements in Reverse Order List Is -- \\n")\r\nprint(l)',
    cases: [
      {
        label: "Sample run",
        sample: [],
        output:
          "original List -- \n\n[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\nAfter Reverse K Elements in Reverse Order List Is -- \n\n[5, 6, 7, 8, 9, 10, 1, 2, 3, 4]",
        error: false,
      },
    ],
  },
  {
    number: 10,
    title: "Sum numbers and count words",
    topic: "Strings",
    difficulty: "Beginner",
    description: "Separates numeric tokens from words in a sentence.",
    question: "Find the sum of the numbers and count the words in a string.",
    filename: "Assignment10.py",
    note: "Captured from a real run on Linux.",
    code: 's = "a classroom has 20 tables, 25 chairs, 2 blackboard, 3 duster."\r\nt = s.split(" ")\r\nsumN  = 0\r\ncountwords = 0\r\nfor i in  t :\r\n    if i.isdigit() == True:\r\n        sumN = sumN + int(i)\r\n    else:\r\n        countwords = countwords  + 1\r\nprint(f"String is --- {s}\\n")\r\nprint("sum and Count Number of words in string\\n")\r\nprint(f"Sum of numbers -- {sumN}\\n")\r\nprint(f"CountWords -- {countwords}\\n")',
    cases: [
      {
        label: "Sample run",
        sample: [],
        output:
          "String is --- a classroom has 20 tables, 25 chairs, 2 blackboard, 3 duster.\n\nsum and Count Number of words in string\n\nSum of numbers -- 50\n\nCountWords -- 7",
        error: false,
      },
    ],
  },
  {
    number: 11,
    title: "Regex input validator",
    topic: "Regular Expressions",
    difficulty: "Advanced",
    description: "Validates an email, phone number or password.",
    question:
      "Validate email ID, mobile number with country code and a strong password using regex.",
    filename: "Assignment11.py",
    note: "Captured from a real run on Linux. Windows keypresses (msvcrt) were simulated. Screen clears appear as blank lines.",
    code: 'import msvcrt as mv \r\nimport os\r\nimport re \r\n\r\ndef emailvalidator():\r\n    os.system("cls")\r\n    print("Regex Email Validator Module---")\r\n    data=input("Enter Mail Id to check -- ")\r\n    if re.match(r"\\w+@+\\w+\\.+\\w+",data):\r\n        print(f"Email {data} is valid Email ID")\r\n    else:\r\n        print(f"Email {data} is not valid Email ID")\r\n\r\n\r\ndef mobileNumbervalidator():\r\n    os.system("cls")\r\n    print(" Regex Mobile Number Validator Module---")\r\n    data=input("Enter Mobile Number with country code to check -- ")\r\n    if re.match(r"^\\+[1-9]+\\-\\d{10}$",data):\r\n        print(f"Phone number {data} is Valid Phone Number")\r\n    else:\r\n        print(f"Phone number {data} is not a valid number")\r\n\r\ndef PasswordValidator():\r\n    os.system("cls")\r\n    print(" Regex Perfect Password Validator Module---")\r\n    data=input("Enter Password to check -- ")\r\n    if re.match(r"^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@#$%&_])[a-zA-Z0-9@#$%&_]{8,}$",data):\r\n        print(f"Password {data} is Valid Password")\r\n    else:\r\n        print(f"Password {data} is not a valid Password")\r\n\r\n\r\n\r\ndef MainModule():\r\n    os.system("cls")\r\n    print("Regex Expresssion Checker Module")\r\n    print("1. Email Validator")\r\n    print("2. Phone Number with country Code Validator ")\r\n    print("3. Password Validator")\r\n    print("4. Exit")\r\n    c=mv.getch().decode().lower()\r\n    if c == \'1\':\r\n        emailvalidator()\r\n    elif c == \'2\':\r\n        mobileNumbervalidator()\r\n    elif c == \'3\':\r\n        PasswordValidator() \r\n    elif c == \'4\':\r\n        pass\r\n    print("Do you want to continue --- press 1 else any key")\r\n    c= mv.getch().decode().lower()\r\n    if c == "1":\r\n        MainModule()\r\n\r\nMainModule()',
    cases: [
      {
        label: "Valid email",
        sample: ["Keys pressed: 1, 0", "Typed values: student@example.com"],
        output:
          "Regex Expresssion Checker Module\n1. Email Validator\n2. Phone Number with country Code Validator \n3. Password Validator\n4. Exit\n\nRegex Email Validator Module---\nEnter Mail Id to check -- student@example.com\nEmail student@example.com is valid Email ID\nDo you want to continue --- press 1 else any key",
        error: false,
      },
      {
        label: "Invalid email",
        sample: ["Keys pressed: 1, 0", "Typed values: student.example.com"],
        output:
          "Regex Expresssion Checker Module\n1. Email Validator\n2. Phone Number with country Code Validator \n3. Password Validator\n4. Exit\n\nRegex Email Validator Module---\nEnter Mail Id to check -- student.example.com\nEmail student.example.com is not valid Email ID\nDo you want to continue --- press 1 else any key",
        error: false,
      },
      {
        label: "Valid phone number",
        sample: ["Keys pressed: 2, 0", "Typed values: +91-9876543210"],
        output:
          "Regex Expresssion Checker Module\n1. Email Validator\n2. Phone Number with country Code Validator \n3. Password Validator\n4. Exit\n\n Regex Mobile Number Validator Module---\nEnter Mobile Number with country code to check -- +91-9876543210\nPhone number +91-9876543210 is Valid Phone Number\nDo you want to continue --- press 1 else any key",
        error: false,
      },
      {
        label: "Invalid phone number",
        sample: ["Keys pressed: 2, 0", "Typed values: 9876543210"],
        output:
          "Regex Expresssion Checker Module\n1. Email Validator\n2. Phone Number with country Code Validator \n3. Password Validator\n4. Exit\n\n Regex Mobile Number Validator Module---\nEnter Mobile Number with country code to check -- 9876543210\nPhone number 9876543210 is not a valid number\nDo you want to continue --- press 1 else any key",
        error: false,
      },
      {
        label: "Valid password",
        sample: ["Keys pressed: 3, 0", "Typed values: Python@123"],
        output:
          "Regex Expresssion Checker Module\n1. Email Validator\n2. Phone Number with country Code Validator \n3. Password Validator\n4. Exit\n\n Regex Perfect Password Validator Module---\nEnter Password to check -- Python@123\nPassword Python@123 is Valid Password\nDo you want to continue --- press 1 else any key",
        error: false,
      },
      {
        label: "Invalid password",
        sample: ["Keys pressed: 3, 0", "Typed values: python"],
        output:
          "Regex Expresssion Checker Module\n1. Email Validator\n2. Phone Number with country Code Validator \n3. Password Validator\n4. Exit\n\n Regex Perfect Password Validator Module---\nEnter Password to check -- python\nPassword python is not a valid Password\nDo you want to continue --- press 1 else any key",
        error: false,
      },
      {
        label: "Exit",
        sample: ["Keys pressed: 4, 0"],
        output:
          "Regex Expresssion Checker Module\n1. Email Validator\n2. Phone Number with country Code Validator \n3. Password Validator\n4. Exit\nDo you want to continue --- press 1 else any key",
        error: false,
      },
      {
        label: "Invalid choice",
        sample: ["Keys pressed: 9, 0"],
        output:
          "Regex Expresssion Checker Module\n1. Email Validator\n2. Phone Number with country Code Validator \n3. Password Validator\n4. Exit\nDo you want to continue --- press 1 else any key",
        error: false,
      },
      {
        label: "Press 1 to continue, then stop",
        sample: [
          "Keys pressed: 1, 1, 1, 0",
          "Typed values: student@example.com | student@example.com",
        ],
        output:
          "Regex Expresssion Checker Module\n1. Email Validator\n2. Phone Number with country Code Validator \n3. Password Validator\n4. Exit\n\nRegex Email Validator Module---\nEnter Mail Id to check -- student@example.com\nEmail student@example.com is valid Email ID\nDo you want to continue --- press 1 else any key\n\nRegex Expresssion Checker Module\n1. Email Validator\n2. Phone Number with country Code Validator \n3. Password Validator\n4. Exit\n\nRegex Email Validator Module---\nEnter Mail Id to check -- student@example.com\nEmail student@example.com is valid Email ID\nDo you want to continue --- press 1 else any key",
        error: false,
      },
    ],
  },
  {
    number: 12,
    title: "Student records with dictionaries",
    topic: "Dictionaries",
    difficulty: "Advanced",
    description:
      "Displays student records and results from a nested dictionary.",
    question:
      "Store student details in a dictionary and show them in different ways.",
    filename: "Assignment12.py",
    note: "Captured from a real run on Linux. Windows keypresses (msvcrt) were simulated. Screen clears appear as blank lines.",
    code: 'import msvcrt as mv\r\nstud_detail = {\r\n    1:{"ID": 101 , "name" :"harshita " , "class" : "BCA" , "PY" : 56 , "CG" : 77 , "AI" : 76 , "IOT" : 67},\r\n    2:{"ID": 102 , "name" :"harshita " , "class" : "BCA" , "PY" : 56 , "CG" : 77 , "AI" : 76 , "IOT" : 67},\r\n    3:{"ID": 103 , "name" :"harshita " , "class" : "BCA" , "PY" : 56 , "CG" : 77 , "AI" : 76 , "IOT" : 67},\r\n    4:{"ID": 104 , "name" :"harshita " , "class" : "BCA" , "PY" : 56 , "CG" : 77 , "AI" : 76 , "IOT" : 67},\r\n    5:{"ID": 105 , "name" :"harshita " , "class" : "BCA" , "PY" : 56 , "CG" : 77 , "AI" : 76 , "IOT" : 67},\r\n    6:{"ID": 106 , "name" :"harshita " , "class" : "BCA" , "PY" : 56 , "CG" : 77 , "AI" : 76 , "IOT" : 67},\r\n    7:{"ID": 107 , "name" :"harshita " , "class" : "BCA" , "PY" : 56 , "CG" : 77 , "AI" : 76 , "IOT" : 67},\r\n    8:{"ID": 108 , "name" :"harshita " , "class" : "BCA" , "PY" : 56 , "CG" : 77 , "AI" : 76 , "IOT" : 67},\r\n    9:{"ID": 109 , "name" :"harshita " , "class" : "BCA" , "PY" : 56 , "CG" : 77 , "AI" : 76 , "IOT" : 67},\r\n    10:{"ID": 110 , "name" :"harshita " , "class" : "BCA" , "PY" : 56 , "CG" : 77 , "AI" : 76 , "IOT" : 67},\r\n    11:{"ID": 111 , "name" :"harshita " , "class" : "BCA" , "PY" : 56 , "CG" : 77 , "AI" : 76 , "IOT" : 67},\r\n    12:{"ID": 112 , "name" :"harshita " , "class" : "BCA" , "PY" : 56 , "CG" : 77 , "AI" : 76 , "IOT" : 67}\r\n}\r\n\r\ndef showDetails(stud_detail):\r\n    print(f"Show Student Details Module")\r\n    print("-" * 40)\r\n    for i in stud_detail:\r\n        print(f"{stud_detail[i][\'ID\']}{stud_detail[i][\'name\']} {stud_detail[i][\'class\']} {stud_detail[i][\'PY\']} {stud_detail[i][\'CG\']} {stud_detail[i][\'AI\']} {stud_detail[i][\'IOT\']}")\r\n        print("-" * 40)\r\ndef showDetailWithMore(stud_detail):\r\n    print(f"Show Student Details Module")\r\n    print("-" * 40)\r\n    TOT = PER = 0\r\n    for i in stud_detail:\r\n        TOT = stud_detail[i][\'PY\'] + stud_detail[i][\'CG\'] + stud_detail[i][\'AI\'] + stud_detail[i][\'IOT\'] \r\n        PER = TOT/400 * 100\r\n        DIV = "First" if PER >=60 else "Second" if PER >= 48 else "Third" if PER >= 36 else "Fail"\r\n        print(f"{stud_detail[i][\'ID\']}{stud_detail[i][\'name\']} {stud_detail[i][\'class\']} {stud_detail[i][\'PY\']} {stud_detail[i][\'CG\']} {stud_detail[i][\'AI\']} {stud_detail[i][\'IOT\']} {TOT} {PER}% {DIV}")\r\n        print("-" * 40)\r\n\r\ndef showIndividual(stud_detail):\r\n    print(f"Show individual Student Details Module")\r\n    var = int(input("Enter Student Id for print student --- "))\r\n    found = False\r\n    print("-" * 40)\r\n    TOT = PER = 0\r\n    for i in stud_detail:\r\n        if(stud_detail[i][\'ID\']) == var:\r\n            TOT = stud_detail[i][\'PY\'] + stud_detail[i][\'CG\'] + stud_detail[i][\'AI\'] + stud_detail[i][\'IOT\'] \r\n            PER = TOT/400 * 100\r\n            DIV = "First" if PER >=60 else "Second" if PER >= 48 else "Third" if PER >= 36 else "Fail"\r\n            print(f"{stud_detail[i][\'ID\']}{stud_detail[i][\'name\']} {stud_detail[i][\'class\']} {stud_detail[i][\'PY\']} {stud_detail[i][\'CG\']} {stud_detail[i][\'AI\']} {stud_detail[i][\'IOT\']} {TOT} {PER}% {DIV}")\r\n            print("-" * 40)\r\n            found = True\r\n    if found == False:\r\n        print("\\n Data Not Found\\n")\r\n\r\ndef showClassWise(stud_detail):\r\n    print(f"Show Student Details Class Wise Module")\r\n    var = input("Enter Student Class for print student --- ")\r\n    found = False\r\n    print("-" * 40)\r\n    TOT = PER = 0\r\n    for i in stud_detail:\r\n        if(stud_detail[i][\'class\']) == var:\r\n            TOT = stud_detail[i][\'PY\'] + stud_detail[i][\'CG\'] + stud_detail[i][\'AI\'] + stud_detail[i][\'IOT\'] \r\n            PER = TOT/400 * 100\r\n            DIV = "First" if PER >=60 else "Second" if PER >= 48 else "Third" if PER >= 36 else "Fail"\r\n            print(f"{stud_detail[i][\'ID\']}{stud_detail[i][\'name\']} {stud_detail[i][\'class\']} {stud_detail[i][\'PY\']} {stud_detail[i][\'CG\']} {stud_detail[i][\'AI\']} {stud_detail[i][\'IOT\']} {TOT} {PER}% {DIV}")\r\n            print("-" * 40)\r\n            found = True\r\n    if found == False:\r\n        print("\\n Data Not Found\\n")\r\ndef MainModule():\r\n    import os\r\n    os.system("cls")\r\n    print("Dictionary Operations -- \\n")\r\n    print("1. Show All details of student")\r\n    print("2. Show all details with percentage, total and division")\r\n    print("3. Show individual student details")\r\n    print("4. Show class wise student details.")\r\n    c = mv.getch().decode()\r\n    if c == \'1\' :\r\n        showDetails(stud_detail)\r\n    elif c == \'2\':\r\n        showDetailWithMore(stud_detail)\r\n    elif c == \'3\':\r\n        showIndividual(stud_detail)\r\n    elif c == \'4\':\r\n        showClassWise(stud_detail)\r\n    print("\\n\\nDo you want to continue press 1 or else any key...")\r\n    c = mv.getch().decode()\r\n    if c == \'1\': \r\n        MainModule()\r\nMainModule()\r\n\r\n    \r\n',
    cases: [
      {
        label: "Show all students",
        sample: ["Keys pressed: 1, 0"],
        output:
          "Dictionary Operations -- \n\n1. Show All details of student\n2. Show all details with percentage, total and division\n3. Show individual student details\n4. Show class wise student details.\nShow Student Details Module\n----------------------------------------\n101harshita  BCA 56 77 76 67\n----------------------------------------\n102harshita  BCA 56 77 76 67\n----------------------------------------\n103harshita  BCA 56 77 76 67\n----------------------------------------\n104harshita  BCA 56 77 76 67\n----------------------------------------\n105harshita  BCA 56 77 76 67\n----------------------------------------\n106harshita  BCA 56 77 76 67\n----------------------------------------\n107harshita  BCA 56 77 76 67\n----------------------------------------\n108harshita  BCA 56 77 76 67\n----------------------------------------\n109harshita  BCA 56 77 76 67\n----------------------------------------\n110harshita  BCA 56 77 76 67\n----------------------------------------\n111harshita  BCA 56 77 76 67\n----------------------------------------\n112harshita  BCA 56 77 76 67\n----------------------------------------\n\n\nDo you want to continue press 1 or else any key...",
        error: false,
      },
      {
        label: "Percentage, total and division",
        sample: ["Keys pressed: 2, 0"],
        output:
          "Dictionary Operations -- \n\n1. Show All details of student\n2. Show all details with percentage, total and division\n3. Show individual student details\n4. Show class wise student details.\nShow Student Details Module\n----------------------------------------\n101harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n102harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n103harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n104harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n105harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n106harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n107harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n108harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n109harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n110harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n111harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n112harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n\n\nDo you want to continue press 1 or else any key...",
        error: false,
      },
      {
        label: "Student ID found",
        sample: ["Keys pressed: 3, 0", "Typed values: 105"],
        output:
          "Dictionary Operations -- \n\n1. Show All details of student\n2. Show all details with percentage, total and division\n3. Show individual student details\n4. Show class wise student details.\nShow individual Student Details Module\nEnter Student Id for print student --- 105\n----------------------------------------\n105harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n\n\nDo you want to continue press 1 or else any key...",
        error: false,
      },
      {
        label: "Student ID not found",
        sample: ["Keys pressed: 3, 0", "Typed values: 999"],
        output:
          "Dictionary Operations -- \n\n1. Show All details of student\n2. Show all details with percentage, total and division\n3. Show individual student details\n4. Show class wise student details.\nShow individual Student Details Module\nEnter Student Id for print student --- 999\n----------------------------------------\n\n Data Not Found\n\n\n\nDo you want to continue press 1 or else any key...",
        error: false,
      },
      {
        label: "Class found",
        sample: ["Keys pressed: 4, 0", "Typed values: BCA"],
        output:
          "Dictionary Operations -- \n\n1. Show All details of student\n2. Show all details with percentage, total and division\n3. Show individual student details\n4. Show class wise student details.\nShow Student Details Class Wise Module\nEnter Student Class for print student --- BCA\n----------------------------------------\n101harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n102harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n103harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n104harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n105harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n106harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n107harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n108harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n109harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n110harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n111harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n112harshita  BCA 56 77 76 67 276 69.0% First\n----------------------------------------\n\n\nDo you want to continue press 1 or else any key...",
        error: false,
      },
      {
        label: "Class not found",
        sample: ["Keys pressed: 4, 0", "Typed values: MCA"],
        output:
          "Dictionary Operations -- \n\n1. Show All details of student\n2. Show all details with percentage, total and division\n3. Show individual student details\n4. Show class wise student details.\nShow Student Details Class Wise Module\nEnter Student Class for print student --- MCA\n----------------------------------------\n\n Data Not Found\n\n\n\nDo you want to continue press 1 or else any key...",
        error: false,
      },
      {
        label: "Invalid choice",
        sample: ["Keys pressed: 9, 0"],
        output:
          "Dictionary Operations -- \n\n1. Show All details of student\n2. Show all details with percentage, total and division\n3. Show individual student details\n4. Show class wise student details.\n\n\nDo you want to continue press 1 or else any key...",
        error: false,
      },
      {
        label: "Press 1 to continue, then stop",
        sample: ["Keys pressed: 1, 1, 1, 0"],
        output:
          "Dictionary Operations -- \n\n1. Show All details of student\n2. Show all details with percentage, total and division\n3. Show individual student details\n4. Show class wise student details.\nShow Student Details Module\n----------------------------------------\n101harshita  BCA 56 77 76 67\n----------------------------------------\n102harshita  BCA 56 77 76 67\n----------------------------------------\n103harshita  BCA 56 77 76 67\n----------------------------------------\n104harshita  BCA 56 77 76 67\n----------------------------------------\n105harshita  BCA 56 77 76 67\n----------------------------------------\n106harshita  BCA 56 77 76 67\n----------------------------------------\n107harshita  BCA 56 77 76 67\n----------------------------------------\n108harshita  BCA 56 77 76 67\n----------------------------------------\n109harshita  BCA 56 77 76 67\n----------------------------------------\n110harshita  BCA 56 77 76 67\n----------------------------------------\n111harshita  BCA 56 77 76 67\n----------------------------------------\n112harshita  BCA 56 77 76 67\n----------------------------------------\n\n\nDo you want to continue press 1 or else any key...\n\nDictionary Operations -- \n\n1. Show All details of student\n2. Show all details with percentage, total and division\n3. Show individual student details\n4. Show class wise student details.\nShow Student Details Module\n----------------------------------------\n101harshita  BCA 56 77 76 67\n----------------------------------------\n102harshita  BCA 56 77 76 67\n----------------------------------------\n103harshita  BCA 56 77 76 67\n----------------------------------------\n104harshita  BCA 56 77 76 67\n----------------------------------------\n105harshita  BCA 56 77 76 67\n----------------------------------------\n106harshita  BCA 56 77 76 67\n----------------------------------------\n107harshita  BCA 56 77 76 67\n----------------------------------------\n108harshita  BCA 56 77 76 67\n----------------------------------------\n109harshita  BCA 56 77 76 67\n----------------------------------------\n110harshita  BCA 56 77 76 67\n----------------------------------------\n111harshita  BCA 56 77 76 67\n----------------------------------------\n112harshita  BCA 56 77 76 67\n----------------------------------------\n\n\nDo you want to continue press 1 or else any key...",
        error: false,
      },
    ],
  },
  {
    number: 13,
    title: "List operations menu",
    topic: "Lists",
    difficulty: "Intermediate",
    description: "Duplicates, missing numbers, sorting and rotation.",
    question: "Perform common list operations from a menu.",
    filename: "Assignment13.py",
    note: "Captured from a real run on Linux. Windows keypresses (msvcrt) were simulated. Screen clears appear as blank lines.",
    code: 'import msvcrt as mv\r\nimport os \r\ndef findDuplicate():\r\n    l=[7,2,10,4,5,4,1,8,3,2]\r\n    t=l\r\n    os.system("cls")\r\n    print(f"Find Duplicate Element -- \\n")\r\n    print(f"Original List Element -- {l} \\n")\r\n    cDup=0\r\n    t1=[]\r\n    print("Duplicate Elements are -- ", end="")\r\n    for i in l:\r\n        if l.count(i) !=1 and t1.count(i)==0:\r\n            print(i, end =" ")\r\n            t1.append(i)\r\n\r\n\r\n\r\ndef findMissingElements():\r\n    l=[1,2,4,5,7,9,10,11,12,14,15]\r\n    t=l\r\n    os.system("cls")\r\n    print(f"Find Missing Element -- \\n")\r\n    print(f"Original List Element -- {l} \\n")\r\n    l=list(set(sorted(l)))\r\n    print(f"Original List Elements After Fliterning  -- {l}\\n")\r\n    t1=l[0]\r\n    i=0\r\n    out=[]\r\n    while(i<len(l)):\r\n        if l[i]!=t1:\r\n            out.append(t1)\r\n            i=i-1\r\n        t1=t1+1\r\n        i=i+1\r\n    print(f"Missing Numbers in List are -- {out}\\n")\r\n\r\n\r\n\r\ndef ShowAscDesc():\r\n    l=[7,2,10,4,5,4,1,8,3,2]\r\n    t=l\r\n    os.system("cls")\r\n    print(f"Find List Element in Ascending And Descending Order -- \\n")\r\n    print(f"Original List Element -- {l} \\n")\r\n    l=list(sorted(l))\r\n    print(f"List Elements in Ascending Order  -- {l}\\n")\r\n    l=l[::-1]\r\n    print(f"List Elements in Descending Order  -- {l}\\n")\r\n\r\n\r\ndef rotateListByK():\r\n    l=[1,2,3,4,5,6,7,8,9,10]\r\n    K=3\r\n    os.system("cls")\r\n    print(f"Rotate List By K Position -- \\n")\r\n    print(f"Original List Element -- {l} \\n")\r\n    print(f"Value of K  -- {K}\\n")\r\n    for i in range(1,K+1):\r\n        t1=l[0]\r\n        l.pop(0)\r\n        l.append(t1)\r\n    print(f"After Rotation List Elements are  -- {l}\\n")\r\n\r\n\r\ndef MainModule():\r\n    os.system("cls")\r\n    print("-----List Operations-----\\n")\r\n    print("a. Find Duplicate Elements")\r\n    print("b. Find All Missing Elements")\r\n    print("c. Sort List In Ascending And Descending Order")\r\n    print("d. Rotate List By K Position")\r\n    c = mv.getch().decode().lower()\r\n\r\n    if c == \'a\':\r\n        findDuplicate()\r\n    elif c == \'b\':\r\n        findMissingElements()\r\n    elif c == \'c\':\r\n        ShowAscDesc()\r\n    elif c == \'d\':\r\n        rotateListByK()\r\n    \r\n    print(f"\\nDo you want to continue.. Press 1 else any key..")\r\n    c = mv.getch().decode()\r\n    if c == \'1\':\r\n        MainModule()\r\n\r\n\r\n\r\nMainModule()        \r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n',
    cases: [
      {
        label: "Duplicate elements",
        sample: ["Keys pressed: a, 0"],
        output:
          "-----List Operations-----\n\na. Find Duplicate Elements\nb. Find All Missing Elements\nc. Sort List In Ascending And Descending Order\nd. Rotate List By K Position\n\nFind Duplicate Element -- \n\nOriginal List Element -- [7, 2, 10, 4, 5, 4, 1, 8, 3, 2] \n\nDuplicate Elements are -- 2 4 \nDo you want to continue.. Press 1 else any key..",
        error: false,
      },
      {
        label: "Missing elements",
        sample: ["Keys pressed: b, 0"],
        output:
          "-----List Operations-----\n\na. Find Duplicate Elements\nb. Find All Missing Elements\nc. Sort List In Ascending And Descending Order\nd. Rotate List By K Position\n\nFind Missing Element -- \n\nOriginal List Element -- [1, 2, 4, 5, 7, 9, 10, 11, 12, 14, 15] \n\nOriginal List Elements After Fliterning  -- [1, 2, 4, 5, 7, 9, 10, 11, 12, 14, 15]\n\nMissing Numbers in List are -- [3, 6, 8, 13]\n\n\nDo you want to continue.. Press 1 else any key..",
        error: false,
      },
      {
        label: "Ascending and descending",
        sample: ["Keys pressed: c, 0"],
        output:
          "-----List Operations-----\n\na. Find Duplicate Elements\nb. Find All Missing Elements\nc. Sort List In Ascending And Descending Order\nd. Rotate List By K Position\n\nFind List Element in Ascending And Descending Order -- \n\nOriginal List Element -- [7, 2, 10, 4, 5, 4, 1, 8, 3, 2] \n\nList Elements in Ascending Order  -- [1, 2, 2, 3, 4, 4, 5, 7, 8, 10]\n\nList Elements in Descending Order  -- [10, 8, 7, 5, 4, 4, 3, 2, 2, 1]\n\n\nDo you want to continue.. Press 1 else any key..",
        error: false,
      },
      {
        label: "Rotate by K",
        sample: ["Keys pressed: d, 0"],
        output:
          "-----List Operations-----\n\na. Find Duplicate Elements\nb. Find All Missing Elements\nc. Sort List In Ascending And Descending Order\nd. Rotate List By K Position\n\nRotate List By K Position -- \n\nOriginal List Element -- [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] \n\nValue of K  -- 3\n\nAfter Rotation List Elements are  -- [4, 5, 6, 7, 8, 9, 10, 1, 2, 3]\n\n\nDo you want to continue.. Press 1 else any key..",
        error: false,
      },
      {
        label: "Invalid choice",
        sample: ["Keys pressed: 9, 0"],
        output:
          "-----List Operations-----\n\na. Find Duplicate Elements\nb. Find All Missing Elements\nc. Sort List In Ascending And Descending Order\nd. Rotate List By K Position\n\nDo you want to continue.. Press 1 else any key..",
        error: false,
      },
      {
        label: "Press 1 to continue, then stop",
        sample: ["Keys pressed: a, 1, a, 0"],
        output:
          "-----List Operations-----\n\na. Find Duplicate Elements\nb. Find All Missing Elements\nc. Sort List In Ascending And Descending Order\nd. Rotate List By K Position\n\nFind Duplicate Element -- \n\nOriginal List Element -- [7, 2, 10, 4, 5, 4, 1, 8, 3, 2] \n\nDuplicate Elements are -- 2 4 \nDo you want to continue.. Press 1 else any key..\n\n-----List Operations-----\n\na. Find Duplicate Elements\nb. Find All Missing Elements\nc. Sort List In Ascending And Descending Order\nd. Rotate List By K Position\n\nFind Duplicate Element -- \n\nOriginal List Element -- [7, 2, 10, 4, 5, 4, 1, 8, 3, 2] \n\nDuplicate Elements are -- 2 4 \nDo you want to continue.. Press 1 else any key..",
        error: false,
      },
    ],
  },
  {
    number: 14,
    title: "Alphabet positions and vowels",
    topic: "Strings",
    difficulty: "Intermediate",
    description: "Works with alphabet positions of letters in a fixed name.",
    question:
      "Show alphabetic positions, star marks, their sum and vowel counts for a string.",
    filename: "Assignment14.py",
    note: "Captured from a real run on Linux. Windows keypresses (msvcrt) were simulated. Screen clears appear as blank lines.",
    code: 'import msvcrt as mv\r\nimport os \r\ndef findcharacterposition():\r\n    s = "Harshita jangid"\r\n    t = s.upper()\r\n    j = 0\r\n    dis = []\r\n    for i in t:\r\n        if(ord(i) >= 65 and ord(i) <= 90):\r\n            print(f"{s[j]} --- {ord(i)-64}")\r\n        else:\r\n            dis.append(i)\r\n        j = j+1\r\n\r\n    print(f"\\n\\nDiscard letters of the string are --{dis}")\r\n\r\ndef printAstrickOncharacterposition():\r\n    s = "Harshita jangid"\r\n    t = s.upper()\r\n    j = 0\r\n    dis = []\r\n    for i in t:\r\n        if(ord(i) >= 65 and ord(i) <= 90):\r\n            print(f"{s[j]} --- {ord(i)-64} --- {\' \'*(ord(i) - 65)}*")\r\n        else:\r\n            dis.append(i)\r\n        j = j+1\r\n\r\n    print(f"\\n\\nDiscard letters of the string are --{dis}")\r\n\r\ndef sumofcharacterPosition():\r\n    s = "Harshita jangid"\r\n    t = s.upper()\r\n    j = 0\r\n    sum = 0\r\n    dis = []\r\n    for i in t:\r\n        if(ord(i) >= 65 and ord(i) <= 90):\r\n            print(f"{s[j]} --- {ord(i)-64:^3}")\r\n            sum+= (ord(i)-64)\r\n        else:\r\n            dis.append(i)\r\n        j = j+1\r\n\r\n    print(f"\\n\\nSum of letters of the string are --{sum}")\r\n \r\ndef vowelsinstring():\r\n    s = "Harshita jangid"\r\n    t = s.upper()\r\n    print(f"String is -- {s}\\n")    \r\n    vow = [\'A\',\'E\',\'I\',\'O\',\'U\']\r\n\r\n    for i in vow:\r\n        print(f"{i} --> {t.count(i)}" )\r\n\r\ndef MainModule():\r\n    import os\r\n    os.system("cls")\r\n    print("String  Operations -- \\n")\r\n    print("1. Find alphabetic position of each letter available in string")\r\n    print("2. Print as-trick sign in front of each character.")\r\n    print("3. Print sum of each character alphabetic position")\r\n    print("4. Count all vowels available in string")\r\n    c = mv.getch().decode()\r\n    if c == \'1\' :\r\n        findcharacterposition()\r\n    elif c == \'2\':\r\n        printAstrickOncharacterposition()\r\n    elif c == \'3\':\r\n        sumofcharacterPosition()\r\n    elif c == \'4\':\r\n        vowelsinstring()\r\n    print("\\n\\nDo you want to continue press 1 or else any key...")\r\n    c = mv.getch().decode()\r\n    if c == \'1\': \r\n        MainModule()\r\nMainModule()\r\n\r\n    \r\n',
    cases: [
      {
        label: "Alphabet positions",
        sample: ["Keys pressed: 1, 0"],
        output:
          "String  Operations -- \n\n1. Find alphabetic position of each letter available in string\n2. Print as-trick sign in front of each character.\n3. Print sum of each character alphabetic position\n4. Count all vowels available in string\nH --- 8\na --- 1\nr --- 18\ns --- 19\nh --- 8\ni --- 9\nt --- 20\na --- 1\nj --- 10\na --- 1\nn --- 14\ng --- 7\ni --- 9\nd --- 4\n\n\nDiscard letters of the string are --[' ']\n\n\nDo you want to continue press 1 or else any key...",
        error: false,
      },
      {
        label: "Star pattern",
        sample: ["Keys pressed: 2, 0"],
        output:
          "String  Operations -- \n\n1. Find alphabetic position of each letter available in string\n2. Print as-trick sign in front of each character.\n3. Print sum of each character alphabetic position\n4. Count all vowels available in string\nH --- 8 ---        *\na --- 1 --- *\nr --- 18 ---                  *\ns --- 19 ---                   *\nh --- 8 ---        *\ni --- 9 ---         *\nt --- 20 ---                    *\na --- 1 --- *\nj --- 10 ---          *\na --- 1 --- *\nn --- 14 ---              *\ng --- 7 ---       *\ni --- 9 ---         *\nd --- 4 ---    *\n\n\nDiscard letters of the string are --[' ']\n\n\nDo you want to continue press 1 or else any key...",
        error: false,
      },
      {
        label: "Sum of positions",
        sample: ["Keys pressed: 3, 0"],
        output:
          "String  Operations -- \n\n1. Find alphabetic position of each letter available in string\n2. Print as-trick sign in front of each character.\n3. Print sum of each character alphabetic position\n4. Count all vowels available in string\nH ---  8 \na ---  1 \nr --- 18 \ns --- 19 \nh ---  8 \ni ---  9 \nt --- 20 \na ---  1 \nj --- 10 \na ---  1 \nn --- 14 \ng ---  7 \ni ---  9 \nd ---  4 \n\n\nSum of letters of the string are --129\n\n\nDo you want to continue press 1 or else any key...",
        error: false,
      },
      {
        label: "Count vowels",
        sample: ["Keys pressed: 4, 0"],
        output:
          "String  Operations -- \n\n1. Find alphabetic position of each letter available in string\n2. Print as-trick sign in front of each character.\n3. Print sum of each character alphabetic position\n4. Count all vowels available in string\nString is -- Harshita jangid\n\nA --> 3\nE --> 0\nI --> 2\nO --> 0\nU --> 0\n\n\nDo you want to continue press 1 or else any key...",
        error: false,
      },
      {
        label: "Invalid choice",
        sample: ["Keys pressed: 9, 0"],
        output:
          "String  Operations -- \n\n1. Find alphabetic position of each letter available in string\n2. Print as-trick sign in front of each character.\n3. Print sum of each character alphabetic position\n4. Count all vowels available in string\n\n\nDo you want to continue press 1 or else any key...",
        error: false,
      },
      {
        label: "Press 1 to continue, then stop",
        sample: ["Keys pressed: 1, 1, 1, 0"],
        output:
          "String  Operations -- \n\n1. Find alphabetic position of each letter available in string\n2. Print as-trick sign in front of each character.\n3. Print sum of each character alphabetic position\n4. Count all vowels available in string\nH --- 8\na --- 1\nr --- 18\ns --- 19\nh --- 8\ni --- 9\nt --- 20\na --- 1\nj --- 10\na --- 1\nn --- 14\ng --- 7\ni --- 9\nd --- 4\n\n\nDiscard letters of the string are --[' ']\n\n\nDo you want to continue press 1 or else any key...\n\nString  Operations -- \n\n1. Find alphabetic position of each letter available in string\n2. Print as-trick sign in front of each character.\n3. Print sum of each character alphabetic position\n4. Count all vowels available in string\nH --- 8\na --- 1\nr --- 18\ns --- 19\nh --- 8\ni --- 9\nt --- 20\na --- 1\nj --- 10\na --- 1\nn --- 14\ng --- 7\ni --- 9\nd --- 4\n\n\nDiscard letters of the string are --[' ']\n\n\nDo you want to continue press 1 or else any key...",
        error: false,
      },
    ],
  },
  {
    number: 15,
    title: "Student file records",
    topic: "File Handling",
    difficulty: "Advanced",
    description: "Inserts, shows and searches student records in a text file.",
    question: "Use file handling to insert, display and search student data.",
    filename: "Assignment15.py",
    note: "Captured from a real run on Linux. Windows keypresses (msvcrt) were simulated. Screen clears appear as blank lines.",
    code: 'import msvcrt as mv \r\nimport os \r\nimport sys\r\n\r\nFILENAME = "student.xls"\r\n\r\ndef insertModule():\r\n    os.system("cls")\r\n    print("Insert Module Called")\r\n    sid = str(int(input("Student ID ---")))\r\n    sname = input("Student_Name--")\r\n    sclas = input("Student_class--")\r\n    scity = input("Student_City--")\r\n    semail = input("Student_Email--")\r\n    fp = open(FILENAME,"a+")\r\n    st = sid + "\\t" + sname + "\\t" + sclas + "\\t" + scity + "\\t" + semail + "\\n"\r\n    fp.write(st)\r\n    print("Data Insert Successfully")\r\n    fp.close()\r\n\r\ndef readModule():\r\n        os.system("cls")\r\n        print("Reading Module Called-- \\n")\r\n        if os.path.exists(FILENAME) == False:\r\n            print(f"\\nNo File Exists\\n")\r\n            return\r\n        fp = open(FILENAME , "r")\r\n        print("-"*100)\r\n        print(f"{\'Student ID\':^10}  {\'Student Name\':<25}    {\'Class\':^15}    {\'City\':^20}  {\'Email\':^20}")\r\n        print("-"*100)\r\n        for i in fp:\r\n            i = i.split("\\t")\r\n            i[4] = str(i[4]).split("\\n")[0]\r\n            print(f"{i[0]:^10}  {i[1]:<25}    {i[2]:^15}    {i[3]:^20}  {i[4]:<20}")\r\n            print("-"*100)\r\n\r\n        fp.close()\r\n\r\ndef searchModule():\r\n        os.system("cls")\r\n        print(f"Search Module Called -- \\n")\r\n        if os.path.exists(FILENAME) == False:\r\n            print(f"\\n No file Exists\\n")\r\n            return\r\n\r\n        data = str(int(input("Enter Student for search --")))\r\n        fp = open(FILENAME , "r")\r\n        print("-"*100)\r\n        print(f"{\'Student ID\':^10}  {\'Student Name\':<25}    {\'Class\':^15}    {\'City\':^20}  {\'Email\':^20}")\r\n        print("-"*100)\r\n        fs = False\r\n        for i in fp:\r\n            i = i.split("\\t")\r\n            i[4] = str(i[4]).split("\\n")[0]\r\n            if i[0] == data:\r\n                print(f"{i[0]:^10}  {i[1]:<25}    {i[2]:^15}    {i[3]:^20}  {i[4]:<20}")\r\n                print("-"*100)\r\n                fs = True\r\n                print("Data Find Successfully")\r\n        fp.close()\r\n        if fs == False:\r\n            print(f"\\nNo Data Found..\\n")\r\n\r\ndef MainModule():\r\n    os.system("cls")\r\n    print("CRUD Operation Using File Handling")\r\n    print(f"1.Insert Operation")\r\n    print(f"2.Show Operation")\r\n    print(f"3.Search Operation")\r\n    print(f"4.Exit")\r\n    c = mv.getch().decode().lower()\r\n    if c == \'1\':\r\n        insertModule()\r\n    elif c == \'2\':\r\n        readModule()\r\n    elif c == \'3\':\r\n        searchModule()\r\n    elif c == \'4\':\r\n        pass\r\n    print(f"\\n Do you want to Continue -- press 1 else any key ---")\r\n    c = mv.getch().decode().lower()\r\n    if c == \'1\':\r\n        MainModule()\r\n\r\nMainModule()        ',
    cases: [
      {
        label: "Insert a record",
        sample: [
          "Keys pressed: 1, 0",
          "Typed values: 101 | Aman | BCA | Jaipur | aman@example.com",
        ],
        output:
          "CRUD Operation Using File Handling\n1.Insert Operation\n2.Show Operation\n3.Search Operation\n4.Exit\n\nInsert Module Called\nStudent ID ---101\nStudent_Name--Aman\nStudent_class--BCA\nStudent_City--Jaipur\nStudent_Email--aman@example.com\nData Insert Successfully\n\n Do you want to Continue -- press 1 else any key ---",
        error: false,
      },
      {
        label: "Show records",
        sample: [
          "Keys pressed: 2, 0",
          "File already holds: 101, Aman, BCA, Jaipur, aman@example.com",
        ],
        output:
          "CRUD Operation Using File Handling\n1.Insert Operation\n2.Show Operation\n3.Search Operation\n4.Exit\n\nReading Module Called-- \n\n----------------------------------------------------------------------------------------------------\nStudent ID  Student Name                      Class                 City                 Email        \n----------------------------------------------------------------------------------------------------\n   101      Aman                               BCA                 Jaipur         aman@example.com    \n----------------------------------------------------------------------------------------------------\n\n Do you want to Continue -- press 1 else any key ---",
        error: false,
      },
      {
        label: "Show when no file exists",
        sample: ["Keys pressed: 2, 0"],
        output:
          "CRUD Operation Using File Handling\n1.Insert Operation\n2.Show Operation\n3.Search Operation\n4.Exit\n\nReading Module Called-- \n\n\nNo File Exists\n\n\n Do you want to Continue -- press 1 else any key ---",
        error: false,
      },
      {
        label: "Search: record found",
        sample: [
          "Keys pressed: 3, 0",
          "Typed values: 101",
          "File already holds: 101, Aman, BCA, Jaipur, aman@example.com",
        ],
        output:
          "CRUD Operation Using File Handling\n1.Insert Operation\n2.Show Operation\n3.Search Operation\n4.Exit\n\nSearch Module Called -- \n\nEnter Student for search --101\n----------------------------------------------------------------------------------------------------\nStudent ID  Student Name                      Class                 City                 Email        \n----------------------------------------------------------------------------------------------------\n   101      Aman                               BCA                 Jaipur         aman@example.com    \n----------------------------------------------------------------------------------------------------\nData Find Successfully\n\n Do you want to Continue -- press 1 else any key ---",
        error: false,
      },
      {
        label: "Search: record not found",
        sample: [
          "Keys pressed: 3, 0",
          "Typed values: 999",
          "File already holds: 101, Aman, BCA, Jaipur, aman@example.com",
        ],
        output:
          "CRUD Operation Using File Handling\n1.Insert Operation\n2.Show Operation\n3.Search Operation\n4.Exit\n\nSearch Module Called -- \n\nEnter Student for search --999\n----------------------------------------------------------------------------------------------------\nStudent ID  Student Name                      Class                 City                 Email        \n----------------------------------------------------------------------------------------------------\n\nNo Data Found..\n\n\n Do you want to Continue -- press 1 else any key ---",
        error: false,
      },
      {
        label: "Search when no file exists",
        sample: ["Keys pressed: 3, 0"],
        output:
          "CRUD Operation Using File Handling\n1.Insert Operation\n2.Show Operation\n3.Search Operation\n4.Exit\n\nSearch Module Called -- \n\n\n No file Exists\n\n\n Do you want to Continue -- press 1 else any key ---",
        error: false,
      },
      {
        label: "Exit",
        sample: ["Keys pressed: 4, 0"],
        output:
          "CRUD Operation Using File Handling\n1.Insert Operation\n2.Show Operation\n3.Search Operation\n4.Exit\n\n Do you want to Continue -- press 1 else any key ---",
        error: false,
      },
      {
        label: "Invalid choice",
        sample: ["Keys pressed: 9, 0"],
        output:
          "CRUD Operation Using File Handling\n1.Insert Operation\n2.Show Operation\n3.Search Operation\n4.Exit\n\n Do you want to Continue -- press 1 else any key ---",
        error: false,
      },
      {
        label: "Press 1 to continue, then stop",
        sample: [
          "Keys pressed: 1, 1, 1, 0",
          "Typed values: 101 | Aman | BCA | Jaipur | aman@example.com | 101 | Aman | BCA | Jaipur | aman@example.com",
        ],
        output:
          "CRUD Operation Using File Handling\n1.Insert Operation\n2.Show Operation\n3.Search Operation\n4.Exit\n\nInsert Module Called\nStudent ID ---101\nStudent_Name--Aman\nStudent_class--BCA\nStudent_City--Jaipur\nStudent_Email--aman@example.com\nData Insert Successfully\n\n Do you want to Continue -- press 1 else any key ---\n\nCRUD Operation Using File Handling\n1.Insert Operation\n2.Show Operation\n3.Search Operation\n4.Exit\n\nInsert Module Called\nStudent ID ---101\nStudent_Name--Aman\nStudent_class--BCA\nStudent_City--Jaipur\nStudent_Email--aman@example.com\nData Insert Successfully\n\n Do you want to Continue -- press 1 else any key ---",
        error: false,
      },
    ],
  },
  {
    number: 16,
    title: "State, city and PIN records",
    topic: "File Handling",
    difficulty: "Advanced",
    description: "Stores and searches state, city and PIN code data.",
    question:
      "Add, show and search state, city and PIN code records using a file.",
    filename: "Assignment16.py",
    note: "Captured from a real run on Linux. Windows keypresses (msvcrt) were simulated. Screen clears appear as blank lines.",
    code: 'import msvcrt as mv\r\nimport os\r\n\r\nFilename = "SCP.xls"\r\n\r\ndef adddata():\r\n    os.system("cls")\r\n    print("Add Record Module\\n")\r\n    st = input("Enter State Name -- ")\r\n    ct = input("Enter City Name -- ")\r\n    pc = str(int(input("Enter Pin Code -- ")))\r\n    fp = open(Filename, "a+")\r\n    data = st + "\\t" + ct + "\\t" + pc + "\\n"\r\n    fp.write(data)\r\n    print("Data Successfully inserted...")\r\n    fp.close()\r\n\r\ndef showstatecitypincode():\r\n    os.system("cls")\r\n    print("Show Record Module\\n")\r\n    fp = open(Filename, "r+")\r\n    print(f"{\'State\':<30} {\'City\':<30} {\'Pincode\':<15}")\r\n    print("-" * 80)\r\n    for i in fp:\r\n        i = i.split("\\t")\r\n        i[2] = i[2].split("\\n")\r\n        print(f"{i[0]:<30} {i[1]:<30} {i[2][0]:<15}")\r\n    fp.close()\r\n\r\ndef Showdistinctdata():\r\n    os.system("cls")\r\n    print("Show Distinct State Module\\n")\r\n    fp = open(Filename, "r+")\r\n    print(f"{\'State\':<15}")\r\n    print("-" * 15)\r\n    t = list()\r\n    for i in fp:\r\n        i = i.split("\\t")\r\n        if t.count(i[0]):\r\n            continue\r\n        t.append(i[0])\r\n    for i in t:\r\n        print(i)\r\n    fp.close()\r\n\r\ndef searchdatabypincode():\r\n    os.system("cls")\r\n    print("Search Data By Pincode Module\\n")\r\n    pc = str(int(input("Enter Pincode for Search Record -- ")))\r\n    fp = open(Filename, "r+")\r\n    print(f"{\'State\':<30} {\'City\':<30} {\'Pincode\':<15}")\r\n    print("-" * 80)\r\n    c = False\r\n    for i in fp:\r\n        i = i.split("\\t")\r\n        i[2] = i[2].split("\\n")\r\n        if i[2][0] == pc:\r\n            print(f"{i[0]:<30} {i[1]:<30} {i[2][0]:<15}")\r\n            c = True\r\n    fp.close()\r\n    if c == False:\r\n        print("No Record Found\\n")\r\n\r\ndef searchdatabycity():\r\n    os.system("cls")\r\n    print("Search data by city Module")\r\n    ct = input("Enter City for searching -- ")\r\n    fp = open(Filename, "r+")\r\n    print(f"{\'State\':<30} {\'City\':<30} {\'Pincode\':<15}")\r\n    print("-" * 80)\r\n    c = False\r\n    for i in fp:\r\n        i = i.split("\\t")\r\n        i[2] = i[2].split("\\n")\r\n        if i[1] == ct:\r\n            print(f"{i[0]:<30} {i[1]:<30} {i[2][0]:<15}")\r\n            c = True\r\n    fp.close()\r\n    if c == False:\r\n        print("No Record Found\\n")\r\n\r\ndef MainModule():\r\n    os.system("cls")\r\n    print("CRUD Operation Using File Handling")\r\n    print("1. Add State City and Pin Code Data")\r\n    print("2. Show State City and Pin Code Data")\r\n    print("3. Show Distinct State Names")\r\n    print("4. Data Search By Pin Code")\r\n    print("5. Data Search By City")\r\n    print("6. Exit")\r\n    c = mv.getch().decode().lower()\r\n    if c == \'1\':\r\n        adddata()\r\n    elif c == \'2\':\r\n        showstatecitypincode()\r\n    elif c == \'3\':\r\n        Showdistinctdata()\r\n    elif c == \'4\':\r\n        searchdatabypincode()\r\n    elif c == \'5\':\r\n        searchdatabycity()\r\n    elif c == \'6\':\r\n        return\r\n    print("\\nDo you want to Continue -- press 1 else any key ---")\r\n    c = mv.getch().decode().lower()\r\n    if c == \'1\':\r\n        MainModule()\r\n\r\nif not os.path.exists(Filename):\r\n    fp = open(Filename, "w")\r\n    fp.close()\r\n\r\nMainModule()',
    cases: [
      {
        label: "Add a record",
        sample: [
          "Keys pressed: 1, 0",
          "Typed values: Rajasthan | Jaipur | 302001",
        ],
        output:
          "CRUD Operation Using File Handling\n1. Add State City and Pin Code Data\n2. Show State City and Pin Code Data\n3. Show Distinct State Names\n4. Data Search By Pin Code\n5. Data Search By City\n6. Exit\n\nAdd Record Module\n\nEnter State Name -- Rajasthan\nEnter City Name -- Jaipur\nEnter Pin Code -- 302001\nData Successfully inserted...\n\nDo you want to Continue -- press 1 else any key ---",
        error: false,
      },
      {
        label: "Show records",
        sample: [
          "Keys pressed: 2, 0",
          "File already holds: Rajasthan, Jaipur, 302001 / Rajasthan, Ajmer, 305001 / Gujarat, Surat, 395003",
        ],
        output:
          "CRUD Operation Using File Handling\n1. Add State City and Pin Code Data\n2. Show State City and Pin Code Data\n3. Show Distinct State Names\n4. Data Search By Pin Code\n5. Data Search By City\n6. Exit\n\nShow Record Module\n\nState                          City                           Pincode        \n--------------------------------------------------------------------------------\nRajasthan                      Jaipur                         302001         \nRajasthan                      Ajmer                          305001         \nGujarat                        Surat                          395003         \n\nDo you want to Continue -- press 1 else any key ---",
        error: false,
      },
      {
        label: "Show when there are no records",
        sample: ["Keys pressed: 2, 0"],
        output:
          "CRUD Operation Using File Handling\n1. Add State City and Pin Code Data\n2. Show State City and Pin Code Data\n3. Show Distinct State Names\n4. Data Search By Pin Code\n5. Data Search By City\n6. Exit\n\nShow Record Module\n\nState                          City                           Pincode        \n--------------------------------------------------------------------------------\n\nDo you want to Continue -- press 1 else any key ---",
        error: false,
      },
      {
        label: "Distinct states",
        sample: [
          "Keys pressed: 3, 0",
          "File already holds: Rajasthan, Jaipur, 302001 / Rajasthan, Ajmer, 305001 / Gujarat, Surat, 395003",
        ],
        output:
          "CRUD Operation Using File Handling\n1. Add State City and Pin Code Data\n2. Show State City and Pin Code Data\n3. Show Distinct State Names\n4. Data Search By Pin Code\n5. Data Search By City\n6. Exit\n\nShow Distinct State Module\n\nState          \n---------------\nRajasthan\nGujarat\n\nDo you want to Continue -- press 1 else any key ---",
        error: false,
      },
      {
        label: "PIN code found",
        sample: [
          "Keys pressed: 4, 0",
          "Typed values: 302001",
          "File already holds: Rajasthan, Jaipur, 302001 / Rajasthan, Ajmer, 305001 / Gujarat, Surat, 395003",
        ],
        output:
          "CRUD Operation Using File Handling\n1. Add State City and Pin Code Data\n2. Show State City and Pin Code Data\n3. Show Distinct State Names\n4. Data Search By Pin Code\n5. Data Search By City\n6. Exit\n\nSearch Data By Pincode Module\n\nEnter Pincode for Search Record -- 302001\nState                          City                           Pincode        \n--------------------------------------------------------------------------------\nRajasthan                      Jaipur                         302001         \n\nDo you want to Continue -- press 1 else any key ---",
        error: false,
      },
      {
        label: "PIN code not found",
        sample: [
          "Keys pressed: 4, 0",
          "Typed values: 999999",
          "File already holds: Rajasthan, Jaipur, 302001 / Rajasthan, Ajmer, 305001 / Gujarat, Surat, 395003",
        ],
        output:
          "CRUD Operation Using File Handling\n1. Add State City and Pin Code Data\n2. Show State City and Pin Code Data\n3. Show Distinct State Names\n4. Data Search By Pin Code\n5. Data Search By City\n6. Exit\n\nSearch Data By Pincode Module\n\nEnter Pincode for Search Record -- 999999\nState                          City                           Pincode        \n--------------------------------------------------------------------------------\nNo Record Found\n\n\nDo you want to Continue -- press 1 else any key ---",
        error: false,
      },
      {
        label: "City found",
        sample: [
          "Keys pressed: 5, 0",
          "Typed values: Jaipur",
          "File already holds: Rajasthan, Jaipur, 302001 / Rajasthan, Ajmer, 305001 / Gujarat, Surat, 395003",
        ],
        output:
          "CRUD Operation Using File Handling\n1. Add State City and Pin Code Data\n2. Show State City and Pin Code Data\n3. Show Distinct State Names\n4. Data Search By Pin Code\n5. Data Search By City\n6. Exit\n\nSearch data by city Module\nEnter City for searching -- Jaipur\nState                          City                           Pincode        \n--------------------------------------------------------------------------------\nRajasthan                      Jaipur                         302001         \n\nDo you want to Continue -- press 1 else any key ---",
        error: false,
      },
      {
        label: "City not found",
        sample: [
          "Keys pressed: 5, 0",
          "Typed values: Delhi",
          "File already holds: Rajasthan, Jaipur, 302001 / Rajasthan, Ajmer, 305001 / Gujarat, Surat, 395003",
        ],
        output:
          "CRUD Operation Using File Handling\n1. Add State City and Pin Code Data\n2. Show State City and Pin Code Data\n3. Show Distinct State Names\n4. Data Search By Pin Code\n5. Data Search By City\n6. Exit\n\nSearch data by city Module\nEnter City for searching -- Delhi\nState                          City                           Pincode        \n--------------------------------------------------------------------------------\nNo Record Found\n\n\nDo you want to Continue -- press 1 else any key ---",
        error: false,
      },
      {
        label: "Exit",
        sample: ["Keys pressed: 6, 0"],
        output:
          "CRUD Operation Using File Handling\n1. Add State City and Pin Code Data\n2. Show State City and Pin Code Data\n3. Show Distinct State Names\n4. Data Search By Pin Code\n5. Data Search By City\n6. Exit",
        error: false,
      },
      {
        label: "Invalid choice",
        sample: ["Keys pressed: 9, 0"],
        output:
          "CRUD Operation Using File Handling\n1. Add State City and Pin Code Data\n2. Show State City and Pin Code Data\n3. Show Distinct State Names\n4. Data Search By Pin Code\n5. Data Search By City\n6. Exit\n\nDo you want to Continue -- press 1 else any key ---",
        error: false,
      },
      {
        label: "Press 1 to continue, then stop",
        sample: [
          "Keys pressed: 1, 1, 1, 0",
          "Typed values: Rajasthan | Jaipur | 302001 | Rajasthan | Jaipur | 302001",
        ],
        output:
          "CRUD Operation Using File Handling\n1. Add State City and Pin Code Data\n2. Show State City and Pin Code Data\n3. Show Distinct State Names\n4. Data Search By Pin Code\n5. Data Search By City\n6. Exit\n\nAdd Record Module\n\nEnter State Name -- Rajasthan\nEnter City Name -- Jaipur\nEnter Pin Code -- 302001\nData Successfully inserted...\n\nDo you want to Continue -- press 1 else any key ---\n\nCRUD Operation Using File Handling\n1. Add State City and Pin Code Data\n2. Show State City and Pin Code Data\n3. Show Distinct State Names\n4. Data Search By Pin Code\n5. Data Search By City\n6. Exit\n\nAdd Record Module\n\nEnter State Name -- Rajasthan\nEnter City Name -- Jaipur\nEnter Pin Code -- 302001\nData Successfully inserted...\n\nDo you want to Continue -- press 1 else any key ---",
        error: false,
      },
    ],
  },
  {
    number: 17,
    title: "Swastik pattern",
    topic: "Patterns",
    difficulty: "Intermediate",
    description: "Prints a traditional Swastik symbol with X characters.",
    question: "Print a Swastik pattern of size N.",
    filename: "Assignment17.py",
    note: "Captured from a real run on Linux.",
    code: 'N = int(input("Enter a Limit"))\r\nprint("\\nSwastik Pattern\\n\\n")\r\nfor i in range(1,N+N):\r\n    for j in range(1,N+N):\r\n        print(f"X" if (i==N or j==N or (i==1 and j>=N)or (i==N+N-1 and j<=N) or (j==1 and i<=N) or (j==N+N-1 and i>=N )or ((i==((N//2)+1) or i==((N//2)+N)) and (j==((N//2)+1) or j==((N//2) +N)))) else" ", end=" ")\r\n    print("")',
    cases: [
      {
        label: "Sample run",
        sample: ["Typed values: 5"],
        output:
          "Enter a Limit5\n\nSwastik Pattern\n\n\nX       X X X X X \nX       X         \nX   X   X   X     \nX       X         \nX X X X X X X X X \n        X       X \n    X   X   X   X \n        X       X \nX X X X X       X ",
        error: false,
      },
    ],
  },
  {
    number: 18,
    title: "Butterfly pattern",
    topic: "Patterns",
    difficulty: "Intermediate",
    description: "Prints a symmetric butterfly of X characters.",
    question: "Print a butterfly pattern for a given limit.",
    filename: "Assignment18.py",
    note: "Captured from a real run on Linux.",
    code: 'print("Butterfly Pattern\\n")\r\nN = int(input("Enter a Limit for Print Butterfly --"))\r\nfor i in range(1, N+N):\r\n    for j in range(1, N+N):\r\n        print("X " if (i<=N and (j<=i or j>=(N+N-i))) or (i > N and (j<=(N-(i-N)) or j>= (N+(i-N)))) else "  ",end="")\r\n    print()    ',
    cases: [
      {
        label: "Sample run",
        sample: ["Typed values: 5"],
        output:
          "Butterfly Pattern\n\nEnter a Limit for Print Butterfly --5\nX               X \nX X           X X \nX X X       X X X \nX X X X   X X X X \nX X X X X X X X X \nX X X X   X X X X \nX X X       X X X \nX X           X X \nX               X ",
        error: false,
      },
    ],
  },
  {
    number: 19,
    title: "Random password generator",
    topic: "Random Module",
    difficulty: "Beginner",
    description: "Builds a random password of a chosen length.",
    question: "Generate a random password from letters, digits and symbols.",
    filename: "Assignment19.py",
    note: "Captured from a real run on Linux.",
    code: 'import random\r\ndef generateRandomPassword(length):\r\n    CA="ABCDEFGHIJKLMNOPQRSTUVWXYZ"\r\n    SA="abcdefghijklmnopqrstuvwxyz"\r\n    DG="0123456789"\r\n    SS="@#$%!*_"\r\n    character=CA+SA+DG+SS\r\n    password="".join(random.choice(character) for i in range(length))\r\n    return password\r\n\r\nlength = int(input("Enter a limit for password -- "))\r\nprint(f"Random Password is -- {generateRandomPassword(length)}")',
    cases: [
      {
        label: "Sample run",
        sample: ["Typed values: 12"],
        output:
          "Enter a limit for password -- 12\nRandom Password is -- 1w5b@TOHMm0C",
        error: false,
      },
    ],
  },
  {
    number: 20,
    title: "Binary and hexadecimal converter",
    topic: "Numbers & Loops",
    difficulty: "Intermediate",
    description: "Converts decimal numbers without built-in converters.",
    question: "Convert a decimal number into binary and hexadecimal.",
    filename: "Assignment20.py",
    note: "Captured from a real run on Linux. Windows keypresses (msvcrt) were simulated. Screen clears appear as blank lines.",
    code: 'import msvcrt as mv\r\nimport os\r\ndef binaryNumber():\r\n    os.system("cls")\r\n    print("Binary Number Converter\\n")\r\n    T = N = int(input("Enter a Decimal Number --"))\r\n    S = ""\r\n    while N > 0:\r\n        S = str(N%2) + S\r\n        N = N // 2\r\n    print(f"Binary of {T} is -- {S}\\n")\r\n\r\ndef HexaDecimalNumber():\r\n    os.system("cls")\r\n    print("HexaDecimal Number Converter\\n")\r\n    T = N = int(input("Enter a Decimal Number --"))\r\n    S = ""\r\n    while N > 0:\r\n        X = N % 16\r\n        Y = str(X) if X <= 9 else str (chr(55+X))\r\n        S = Y +S\r\n        N = N // 16\r\n    print(f"HexaDecimal of {T} is -- {S}\\n")\r\n\r\ndef MainModule():\r\n    os.system("cls")\r\n    print("Binary and HexaDecimal Number Converter\\n")\r\n    print("1. Binary Number Converter")\r\n    print("2. HexaDecimal Number Converter")\r\n    print("3. Exit")\r\n    c = mv.getch().decode()\r\n    if c == \'1\':\r\n        binaryNumber()\r\n    elif c == \'2\':\r\n        HexaDecimalNumber()\r\n    print("\\nDo You Want to Continue ..  Press 1 else any key..")\r\n    c = mv.getch().decode()\r\n    if c == \'1\':\r\n        MainModule()\r\nMainModule()    \r\n\r\n# n = input("enter a string")\r\n# print(n)',
    cases: [
      {
        label: "Decimal to binary",
        sample: ["Keys pressed: 1, 0", "Typed values: 25"],
        output:
          "Binary and HexaDecimal Number Converter\n\n1. Binary Number Converter\n2. HexaDecimal Number Converter\n3. Exit\n\nBinary Number Converter\n\nEnter a Decimal Number --25\nBinary of 25 is -- 11001\n\n\nDo You Want to Continue ..  Press 1 else any key..",
        error: false,
      },
      {
        label: "Decimal to hexadecimal",
        sample: ["Keys pressed: 2, 0", "Typed values: 255"],
        output:
          "Binary and HexaDecimal Number Converter\n\n1. Binary Number Converter\n2. HexaDecimal Number Converter\n3. Exit\n\nHexaDecimal Number Converter\n\nEnter a Decimal Number --255\nHexaDecimal of 255 is -- FF\n\n\nDo You Want to Continue ..  Press 1 else any key..",
        error: false,
      },
      {
        label: "Zero as input",
        sample: ["Keys pressed: 1, 0", "Typed values: 0"],
        output:
          "Binary and HexaDecimal Number Converter\n\n1. Binary Number Converter\n2. HexaDecimal Number Converter\n3. Exit\n\nBinary Number Converter\n\nEnter a Decimal Number --0\nBinary of 0 is -- \n\n\nDo You Want to Continue ..  Press 1 else any key..",
        error: false,
      },
      {
        label: "Exit",
        sample: ["Keys pressed: 3, 0"],
        output:
          "Binary and HexaDecimal Number Converter\n\n1. Binary Number Converter\n2. HexaDecimal Number Converter\n3. Exit\n\nDo You Want to Continue ..  Press 1 else any key..",
        error: false,
      },
      {
        label: "Invalid choice",
        sample: ["Keys pressed: 9, 0"],
        output:
          "Binary and HexaDecimal Number Converter\n\n1. Binary Number Converter\n2. HexaDecimal Number Converter\n3. Exit\n\nDo You Want to Continue ..  Press 1 else any key..",
        error: false,
      },
      {
        label: "Press 1 to continue, then stop",
        sample: ["Keys pressed: 1, 1, 1, 0", "Typed values: 25 | 25"],
        output:
          "Binary and HexaDecimal Number Converter\n\n1. Binary Number Converter\n2. HexaDecimal Number Converter\n3. Exit\n\nBinary Number Converter\n\nEnter a Decimal Number --25\nBinary of 25 is -- 11001\n\n\nDo You Want to Continue ..  Press 1 else any key..\n\nBinary and HexaDecimal Number Converter\n\n1. Binary Number Converter\n2. HexaDecimal Number Converter\n3. Exit\n\nBinary Number Converter\n\nEnter a Decimal Number --25\nBinary of 25 is -- 11001\n\n\nDo You Want to Continue ..  Press 1 else any key..",
        error: false,
      },
    ],
  },
];
