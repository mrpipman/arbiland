from setuptools import setup, find_packages

with open("README.md", "r", encoding="utf-8") as fh:
    long_description = fh.read()

setup(
    name="arbiboard-sdk",
    version="1.0.0",
    author="ArbiBoard Team",
    author_email="support@arbiboard.app",
    description="Official Python SDK for ArbiBoard API - Sports arbitrage betting platform",
    long_description=long_description,
    long_description_content_type="text/markdown",
    url="https://github.com/arbiboard/sdk-python",
    project_urls={
        "Bug Tracker": "https://github.com/arbiboard/sdk-python/issues",
        "Documentation": "https://arbiboard.app/docs",
        "Homepage": "https://arbiboard.app"
    },
    classifiers=[
        "Development Status :: 5 - Production/Stable",
        "Intended Audience :: Developers",
        "License :: OSI Approved :: MIT License",
        "Operating System :: OS Independent",
        "Programming Language :: Python :: 3",
        "Programming Language :: Python :: 3.8",
        "Programming Language :: Python :: 3.9",
        "Programming Language :: Python :: 3.10",
        "Programming Language :: Python :: 3.11",
        "Topic :: Software Development :: Libraries :: Python Modules",
        "Topic :: Internet :: WWW/HTTP :: Dynamic Content",
        "Topic :: Office/Business :: Financial :: Investment"
    ],
    package_dir={"": "."},
    packages=find_packages(),
    python_requires=">=3.8",
    install_requires=[
        "urllib3>=1.25.3",
        "python-dateutil",
        "certifi",
        "typing-extensions>=4.0.0"
    ],
    keywords=[
        "arbiboard",
        "sports",
        "betting", 
        "arbitrage",
        "surebet",
        "ml",
        "api",
        "sdk",
        "python"
    ]
)
