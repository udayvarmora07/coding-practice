#!/usr/bin/bash
if grep search_pattern file_path; then
    echo "searching done successfully!"
else 
    echo "pattern is not found"
fi

----------------------------------------------------

#!/usr/bin/bash
while IFS=',' read -r column1, column2, column3; do
    echo "Column1: $column1, Column2: $column2, Column3: $column3"
done > "test.csv"

-----------------------------------------------------

#!/usr/bin/bash
sudo apt update
sudo apt upgrade -y

-----------------------------------------------------

#!/usr/bin/bash
log_file="filePath"
exec > "$log_file" 2>&1
echo "Scripted started at $(date)"
echo "Script end at $(date)"

------------------------------------------------------

set -x #for debugging
set -e #for error handling

------------------------------------------------------

#!/usr/bin/bash
cpu_usage = $(top bn1 | grep "Cpu(s)" | awk '{print $2 + $4}')
echo "CPU Usage: $cpu_usage"

-------------------------------------------------------

#!/usr/bin/bash
threshold = 90 # 90 in percentage
disk_usage = $(df -h / | tail -n 1 | awk '{print $5}' | sed 's/%//')

if [ "$disk_usage" -ge "$threshold" ]; then
    echo "disk space is running low. disk usage: $disk_usage%"
else
    echo "disk space is running high."
fi

-----------------------------------------------------------

#!/usr/bin/bash

install_packages() {
    local package_manager=""

    if [ -x "$(command -v apt-get)" ]; then
        package_manager="apt-get"
    elif [ -x "$(command -v yum)" ]; then
        package_manager="yum"
    else
        echo "No package manager found"
        exit 1
    fi

    echo "Updating packages list..."
    sudo $package_manager -y update
    echo "Installing packages"
    sudo $package_manager -y install package1 package2
}

install_packages

-----------------------------------------------------------